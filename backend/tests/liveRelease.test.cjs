const assert = require('node:assert/strict');
const { test } = require('node:test');
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const esbuild = require('../../frontend/node_modules/esbuild');
const root = path.resolve(__dirname, '../..');
const { serveSinglePageApp } = require('@cloudflare/kv-asset-handler');

// 자산 읽기만 대체하고 실제 Worker·Hono 경로·SQL을 함께 검증한다.
async function loadWorker() {
  const bundle = await esbuild.build({ entryPoints: [path.join(root, 'backend/src/index.ts')], bundle: true, platform: 'node', format: 'cjs', write: false,
    plugins: [{ name: 'local-assets', setup(build) {
      build.onResolve({ filter: /^(__STATIC_CONTENT_MANIFEST|@cloudflare\/kv-asset-handler)$/ }, args => ({ path: args.path, namespace: 'local-assets' }));
      build.onLoad({ filter: /.*/, namespace: 'local-assets' }, args => ({ contents: args.path === '__STATIC_CONTENT_MANIFEST' ? 'export default "{}";' : `export const serveSinglePageApp = (...args) => globalThis.__releaseMap(...args); export async function getAssetFromKV({request}, options={}) { const mapped=options.mapRequestToAsset ? options.mapRequestToAsset(request) : request; const p=new URL(mapped.url).pathname; return new Response(globalThis.__releaseAssets[p] || globalThis.__releaseAssets['/index.html']); }` }));
    } }],
  });
  const loaded = new Module(__filename, module); loaded._compile(bundle.outputFiles[0].text, __filename);
  return loaded.exports.default;
}

// 계정·연락처를 복제하지 않고 운영 공개 스키마와 공개 프로필만 리허설에 넣는다.
function database(snapshot) {
  const sqlite = new DatabaseSync(':memory:');
  if (snapshot) {
    for (const table of snapshot.schema) sqlite.exec(table.sql);
    for (const [table, rows] of [['streamerChannel', snapshot.channels], ['streamerChannel_info', snapshot.profiles]]) {
      for (const row of rows) {
        const columns = Object.keys(row);
        sqlite.prepare(`INSERT INTO ${table}(${columns.join(',')}) VALUES(${columns.map(() => '?').join(',')})`).run(...Object.values(row));
      }
    }
  } else {
    sqlite.exec(`CREATE TABLE streamerChannel(id INTEGER PRIMARY KEY,platform TEXT,channel_url TEXT,channel_name TEXT); CREATE TABLE streamerChannel_info(id INTEGER PRIMARY KEY,channel_id INTEGER,slug TEXT,display_name TEXT,profile_image_url TEXT,description TEXT,agency_name TEXT,country_code TEXT,x_url TEXT,debut_date TEXT,debut_time TEXT,timezone TEXT,start_at_utc TEXT);`);
  }
  sqlite.exec(`CREATE TABLE admin_users(id INTEGER PRIMARY KEY,username TEXT,password_hash TEXT,salt TEXT,role TEXT,last_login_at TEXT); CREATE TABLE debut_submissions(id INTEGER PRIMARY KEY,status TEXT);`);
  sqlite.exec(fs.readFileSync(path.join(root, 'backend/migrations/0030_broadcast_statistics_collection.sql'), 'utf8'));
  // 추가 마이그레이션은 재실행해도 기존 공개 데이터를 변경하지 않는다.
  for (let i = 0; i < 2; i++) { sqlite.exec(fs.readFileSync(path.join(root, 'backend/migrations/0036_portal_requests.sql'), 'utf8')); sqlite.exec(fs.readFileSync(path.join(root, 'backend/migrations/0037_portal_submission_and_history.sql'), 'utf8')); }
  const wrap = (sql, args = []) => ({ bind(...values) { return wrap(sql, sql.includes('?1') ? [Object.fromEntries(values.map((value, index) => [String(index + 1), value]))] : values); }, async first() { return sqlite.prepare(sql).get(...args) || null; }, async all() { return { results: sqlite.prepare(sql).all(...args) }; }, async run() { return sqlite.prepare(sql).run(...args); } });
  return { sqlite, prepare: wrap, async batch(statements) { sqlite.exec('BEGIN'); try { const rows = []; for (const statement of statements) rows.push(await statement.run()); sqlite.exec('COMMIT'); return rows; } catch (error) { sqlite.exec('ROLLBACK'); throw error; } } };
}

// 외부 발송·원격 쓰기 없이 로컬 Worker에만 요청한다.
async function setup(snapshot) {
  global.__releaseMap = serveSinglePageApp;
  global.__releaseAssets = Object.fromEntries(['index', 'dev', 'portal'].map(name => [`/${name}.html`, fs.readFileSync(path.join(root, `frontend/dist/${name}.html`), 'utf8')]));
  const worker = await loadWorker();
  const db = database(snapshot);
  const env = { DB: db, PORTAL_ENABLED: 'true' };
  const ctx = { waitUntil() {}, passThroughOnException() {} };
  const call = (route, options = {}, host = 'vdebut.live') => worker.fetch(new Request(`https://${host}${route}`, options), env, ctx);
  return { db, call };
}

test('운영·개발·비공개·잘못된 URL의 셸과 검색 설정을 분리한다', async () => {
  const { db, call } = await setup();
  try {
    for (const route of ['/', '/upload', '/creators', '/creators/register', '/about', '/guide', '/contact', '/privacy', '/terms', '/analytics', '/analytics/chzzk', '/analytics/soop']) {
      const response = await call(route); const html = await response.text();
      assert.equal(response.status, 200, route);
      // 입력 화면은 짧은 양식이라 검색 제외·링크 따라가기(기획 41 A2), 나머지 안내 화면은 검색 허용.
      const form = route === '/upload' || route === '/creators/register';
      if (!route.startsWith('/analytics')) assert.match(html, form ? /content="noindex, follow"/ : /content="index, follow"/, route);
      assert.doesNotMatch(html, /gtm\.js|GTM-KWX992HR/); assert.match(html, /G-LS6E68YC5K/); assert.doesNotMatch(html, /dev\.vdebut\.live/);
      assert.match(html, /portal-main-/, route);
      if (!route.startsWith('/analytics')) assert.equal(response.headers.get('X-Robots-Tag'), null);
    }
    for (const route of ['/admin', '/admin?view=legacy', '/me/favorites', '/submissions/private']) {
      const response = await call(route); assert.equal(response.status, 200); assert.match(response.headers.get('X-Robots-Tag'), /noindex/);
      assert.equal(response.headers.get('Cache-Control'), 'no-store');
    }
    const dev = await call('/', {}, 'dev.vdebut.live'); const html = await dev.text();
    for (const [language, title] of [['ja', '新人VTuber'], ['en', 'New VTuber']]) {
      const localized = await (await call(`/?lang=${language}`)).text();
      assert.ok(localized.includes(`<html lang="${language}">`)); assert.ok(localized.includes(title));
      assert.ok(localized.includes(`rel="canonical" href="https://vdebut.live/?lang=${language}"`));
      assert.match(localized, /hreflang="ko"/); assert.match(localized, /hreflang="ja"/); assert.match(localized, /hreflang="en"/);
    }
    assert.match(dev.headers.get('X-Robots-Tag'), /noindex/); assert.doesNotMatch(html, /GTM-KWX992HR/);
    const devAnalytics = await call('/analytics', {}, 'dev.vdebut.live');
    const devAnalyticsHtml = await devAnalytics.text();
    assert.equal(devAnalytics.status, 200);
    assert.match(devAnalytics.headers.get('X-Robots-Tag'), /noindex/);
    assert.match(devAnalyticsHtml, /<title>방송 통계 · 치지직·SOOP 실시간 시청자와 인기 게임 순위/);
    // 새 통계 첫 화면은 예전 대시보드 자료(activity-bootstrap) 대신 글로 된 요약을 싣는다.
    assert.match(devAnalyticsHtml, /<h1>방송 통계<\/h1>/);
    assert.doesNotMatch(devAnalyticsHtml, /id="activity-bootstrap"/);
    assert.doesNotMatch(devAnalyticsHtml, /페이지를 찾을 수 없어요|GTM-KWX992HR/);
    assert.equal((await call('/missing-page')).status, 404); assert.equal((await call('/creator/missing')).status, 404);
    assert.equal((await call('/analytics/missing', {}, 'dev.vdebut.live')).status, 404);
    assert.equal((await call('/analytics/streamer/bad')).status, 404);
    assert.match(await (await call('/robots.txt')).text(), /Sitemap: https:\/\/vdebut.live\/sitemap.xml/);
    assert.equal(await (await call('/robots.txt', {}, 'dev.vdebut.live')).text(), 'User-agent: *\nDisallow: /\n');
  } finally { db.sqlite.close(); }
});

test('말미 슬래시와 언어별 사이트맵·robots 정책이 같은 대표 주소를 사용한다', async () => {
  const { db, call } = await setup();
  try {
    const redirect = await call('/creators/?lang=en&utm_source=test');
    assert.equal(redirect.status, 308); assert.equal(redirect.headers.get('location'), '/creators?lang=en&utm_source=test');
    const xml = await (await call('/sitemap.xml')).text();
    assert.match(xml, /xmlns:xhtml=/); assert.match(xml, /https:\/\/vdebut.live\/guide\?lang=en/);
    assert.doesNotMatch(xml, /<lastmod>|\/admin|\/me\/|\/submissions\//);
    const robots = await (await call('/robots.txt', { headers: { 'User-Agent': 'Mediapartners-Google' } })).text();
    assert.match(robots, /Allow: \/\n/); assert.doesNotMatch(robots, /Disallow: \/\n/);
    assert.match(robots, /Disallow: \/api\//);
    const missing = await call('/creator/missing'); const html = await missing.text();
    assert.equal(missing.status, 404); assert.match(html, /name="robots" content="noindex, nofollow"/);
    assert.doesNotMatch(html, /hreflang=/);
  } finally { db.sqlite.close(); }
});

test('초기 소개·통계 조회 오류는 503을 유지하고 사람이 읽을 복구 화면을 제공한다', async () => {
  const { db, call } = await setup();
  try {
    db.prepare = () => { throw new Error('test-only database failure'); };
    for (const route of ['/creator/example?lang=en', '/analytics']) {
      const response = await call(route); const html = await response.text();
      assert.equal(response.status, 503); assert.match(response.headers.get('X-Robots-Tag'), /noindex/);
      assert.equal(response.headers.get('Cache-Control'), 'no-store');
      assert.match(html, /name="viewport"/); assert.match(html, /<h1>/); assert.match(html, /\/contact/);
      assert.doesNotMatch(html, /test-only database failure|Error:|stack/);
    }
  } finally { db.sqlite.close(); }
});

test('기존 관리자 경로의 인증 누락·고정 서명 위조·로그인 우회를 차단한다', async () => {
  const { db, call } = await setup();
  try {
    for (const [route, method] of [['/api/v1/admin/crawler/logs', 'GET'], ['/api/v1/admin/crawler/run', 'POST'], ['/api/v1/admin/submissions', 'GET'], ['/api/v1/admin/streamers', 'GET']]) {
      const response = await call(route, { method }); assert.equal(response.status, 401); assert.equal(response.headers.get('Cache-Control'), 'no-store');
    }
    const hash = async value => Buffer.from(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))).toString('hex');
    const payload = btoa(JSON.stringify({ uid: 1, role: 'ADMIN', exp: Date.now() + 60000 }));
    const forged = `${payload}.${await hash(payload + 'vdebut_admin_secret_key_2026_secure')}`;
    assert.equal((await call('/api/v1/admin/streamers', { headers: { Authorization: `Bearer ${forged}` } })).status, 401);
    assert.equal((await call('/api/v1/creator/example', { method: 'DELETE' })).status, 403);
    db.sqlite.prepare('INSERT INTO admin_users VALUES(1,?,?,?,?,NULL)').run('test-admin', await hash('test-passwordsalt'), 'salt', 'ADMIN');
    const response = await call('/api/v1/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://vdebut.live' }, body: JSON.stringify({ username: 'test-admin', password: 'test-password' }) });
    assert.equal(response.status, 200); const login = await response.json(); assert.ok(login.success && login.token);
    assert.equal((await call('/api/v1/admin/streamers', { headers: { Authorization: `Bearer ${login.token}` } })).status, 200);
    await call('/api/v1/portal/admin/logout', { method: 'POST', headers: { 'X-Admin-Key': login.token } });
    assert.equal((await call('/api/v1/admin/streamers', { headers: { Authorization: `Bearer ${login.token}` } })).status, 401);
    // 두 로그인 주소를 번갈아 사용해도 실패 횟수 제한이 합산된다.
    for (let i = 0; i < 8; i++) assert.equal((await call(i % 2 ? '/api/v1/admin/login' : '/api/v1/portal/admin/login', { method: 'POST', body: '{}' })).status, 401);
    assert.equal((await call('/api/v1/admin/login', { method: 'POST', body: '{}' })).status, 429);
  } finally { db.sqlite.close(); }
});

test('새 등록은 기존 CMS 목록·삭제·소개 URL·사이트맵까지 일관되게 연결한다', async () => {
  const { db, call } = await setup();
  try {
    const token = 'local-admin';
    const hash = Buffer.from(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))).toString('hex');
    db.sqlite.prepare('INSERT INTO portal_sessions VALUES(?,?)').run(hash, Date.now() + 60000);
    const body = { countryCode: 'KR', requesterRole: 'SELF', kind: 'DEBUT', displayName: '테스트 <script>홍보</script>', description: '게임 & 노래 "소개" — 매주 금요일 밤 팬들과 함께 종합 게임과 신곡 커버를 진행합니다. 주말에는 시청자와 함께 노래 신청을 받고, 평일 저녁에는 공포 게임과 협동 게임을 번갈아 합니다. 데뷔 첫 주에는 매일 방송할 예정이에요. 방송이 끝나면 다시보기와 짧은 클립을 정리해 팬카페에 올립니다.', platform: 'CHZZK', channelUrl: 'https://chzzk.naver.com/' + 'a'.repeat(32), dateState: 'FIXED', debutDate: '2026-10-20', debutTime: '20:00', timezone: 'Asia/Seoul', contactEmail: 'private@example.com' };
    const registered = await (await call('/api/v1/portal/requests', { method: 'POST', body: JSON.stringify(body) })).json();
    const result = await (await call(`/api/v1/portal/admin/requests/${registered.id}/decision`, { method: 'POST', headers: { 'X-Admin-Key': token }, body: JSON.stringify({ status: 'APPROVED', contentChecked: true }) })).json();
    assert.ok(result.slug);
    const events = await (await call('/api/v1/events')).json(); assert.equal(events.total, 1); assert.equal(events.events[0].creator.slug, result.slug);
    const creator = await (await call(`/api/v1/creator/${result.slug}`)).json(); assert.equal(creator.creator.displayName, body.displayName);
    const profilePage = await call(`/creator/${result.slug}`); const html = await profilePage.text();
    assert.equal(profilePage.status, 200); assert.doesNotMatch(html, /<script>홍보<\/script>/); assert.match(html, /&lt;script&gt;/); assert.doesNotMatch(html, /private@example.com/);
    const sitemap = await (await call('/sitemap.xml')).text(); assert.ok(sitemap.includes(`/creator/${result.slug}`)); assert.doesNotMatch(sitemap, /\/admin|\/me\/|\/submissions\//);
    const list = await (await call('/api/v1/admin/streamers', { headers: { Authorization: `Bearer ${token}` } })).json(); assert.equal(list.total, 1); assert.equal(list.streamers[0].slug, result.slug);
    assert.equal((await call(`/api/v1/admin/streamers/${result.slug}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })).status, 200);
    assert.equal((await call(`/creator/${result.slug}`)).status, 404);
    assert.equal((await (await call('/api/v1/events')).json()).total, 0);
  } finally { db.sqlite.close(); }
});

function loadReleaseSource(file) {
  const source = path.join(root, file);
  const loaded = new Module(source, module);
  loaded._compile(esbuild.buildSync({ entryPoints: [source], bundle: true, platform: 'node', format: 'cjs', write: false }).outputFiles[0].text, source);
  return loaded.exports;
}

function creatorLocations(xml) {
  return [...xml.matchAll(/<loc>https:\/\/vdebut\.live\/creator\/([^<]+)<\/loc>/g)].map(match => match[1]).sort();
}

// 운영 스냅샷 없이 CI에서도 공개와 검색 노출을 분리해 확인한다.
test('승인된 짧은 소개는 직접 열리고 긴 소개만 검색되며 미검토 등록은 비공개다', async () => {
  const { db, call } = await setup();
  try {
    const { reviewedProfile } = loadReleaseSource('shared/contentReview.ts');
    const insert = db.sqlite.prepare('INSERT INTO portal_profiles (slug, channel_url, data) VALUES (?, ?, ?)');
    for (const slug of ['short', 'rich', 'pending']) {
      const data = { slug, displayName: '방송인', source: 'REGISTERED', description: '가'.repeat(slug === 'short' ? 99 : 100),
        platform: 'SOOP', channelUrl: 'https://www.sooplive.com/station/' + slug, avatarUrl: '', tags: [], languages: [],
        countryCode: 'KR', agency: '', xUrl: '', dateState: 'NONE', debutDate: '', debutTime: '', timezone: 'Asia/Seoul',
        startAtUtc: '', targetMonth: '', ownerVerified: false };
      const profile = slug === 'pending' ? data : reviewedProfile(data, 'APPROVED', '2026-12-01T00:00:00Z');
      insert.run(slug, data.channelUrl, JSON.stringify(profile));
    }
    const list = await (await call('/api/v1/portal/profiles')).json();
    assert.deepEqual(list.profiles.map(p => p.slug).sort(), ['rich', 'short']);
    const short = await call('/creator/short');
    assert.equal(short.status, 200);
    assert.equal(short.headers.get('X-Robots-Tag'), 'noindex, follow');
    assert.match(await short.text(), /name="robots" content="noindex, follow"/);
    const rich = await call('/creator/rich');
    assert.equal(rich.status, 200);
    assert.match(await rich.text(), /name="robots" content="index, follow"/);
    assert.equal((await call('/creator/pending')).status, 404);
    assert.deepEqual(creatorLocations(await (await call('/sitemap.xml')).text()), ['rich']);
  } finally { db.sqlite.close(); }
});

const snapshotPath = path.join(root, '.cache/live-release/live-public.json');
test('기존 원문은 보존하되 미검토 소개는 공개 API·직접 주소·사이트맵에서 제외한다', { skip: !fs.existsSync(snapshotPath) }, async () => {
  const snapshot = JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));
  const { db, call } = await setup(snapshot);
  try {
    const profiles = await (await call('/api/v1/portal/profiles')).json();
    assert.ok(profiles.profiles.length > 300);
    const { readPortalProfiles } = loadReleaseSource('backend/src/services/portalProfileRepository.ts');
    const { isPublicProfile, isProfileIndexable } = loadReleaseSource('shared/contentReview.ts');
    const { isAutoRegisteredChannelProfile } = loadReleaseSource('shared/portal.ts');
    const raw = await readPortalProfiles(db);
    assert.deepEqual(raw.map(row => row.slug).sort(), snapshot.profiles.map(row => row.slug).sort());
    for (const row of snapshot.profiles) {
      const actual = raw.find(profile => profile.slug === row.slug);
      assert.equal(actual.displayName, row.display_name); assert.equal(actual.startAtUtc, row.start_at_utc);
    }
    const visible = raw.filter(row => isPublicProfile(row) && !isAutoRegisteredChannelProfile(row));
    assert.deepEqual(profiles.profiles.map(row => row.slug).sort(), visible.map(row => row.slug).sort());
    const response = await call('/creator/' + encodeURIComponent(visible[0].slug));
    assert.equal(response.status, 200);
    const sitemap = await (await call('/sitemap.xml')).text();
    // 스냅샷에는 방송 이력이 없으므로 자체 소개만으로 노출되는 주소 집합을 비교한다.
    const expected = visible.filter(row => isProfileIndexable(row, 0)).map(row => encodeURIComponent(row.slug)).sort();
    assert.deepEqual(creatorLocations(sitemap), expected);
    console.log('snapshot profiles', raw.length, 'public', visible.length, 'indexed', expected.length);
    assert.equal(db.sqlite.prepare('SELECT COUNT(*) AS count FROM portal_requests').get().count, 0);
  } finally { db.sqlite.close(); }
});

test('공개 소개 목록은 60초 캐시, 정적 이미지는 30일 캐시를 사용한다', async () => {
  const { db, call } = await setup();
  try {
    const list = await call('/api/v1/portal/profiles?version=3');
    assert.equal(list.status, 200);
    assert.equal(list.headers.get('cache-control'), 'public, max-age=60');
    const image = await call('/images/spotlight_stage_bg.webp');
    assert.match(image.headers.get('cache-control') || '', /max-age=2592000/);
  } finally { db.sqlite.close(); }
});

test('준비 안 된 SOOP 통계는 검색·사이트맵에서 빼고, 집계 기준은 싣고, 게임·태그 화면은 자기 제목과 검색 제외 메타를 쓴다', async () => {
  const { db, call } = await setup();
  try {
    const soop = await call('/analytics/soop');
    const soopHtml = await soop.text();
    assert.equal(soop.status, 200);
    assert.match(soop.headers.get('X-Robots-Tag') || '', /noindex/);
    assert.match(soopHtml, /<meta name="robots" content="noindex,follow">/);
    const sitemap = await (await call('/sitemap.xml')).text();
    assert.match(sitemap, /<loc>https:\/\/vdebut.live\/analytics\/method<\/loc>/);
    assert.doesNotMatch(sitemap, /<loc>https:\/\/vdebut.live\/analytics\/soop<\/loc>/);
    const game = await call(`/analytics/game/${encodeURIComponent('리그 오브 레전드')}`);
    const gameHtml = await game.text();
    assert.match(gameHtml, /<title>리그 오브 레전드 방송 통계/);
    assert.match(gameHtml, /<meta name="robots" content="noindex,follow">/);
    assert.doesNotMatch(gameHtml, /<title>신규 버튜버 데뷔 캘린더/);
    const tagHtml = await (await call(`/analytics/tag/${encodeURIComponent('버튜버')}`)).text();
    assert.match(tagHtml, /<title>#버튜버 태그 방송 통계/);
  } finally { db.sqlite.close(); }
});

test('채널 통계 첫 HTML은 예전 활동 집계 없이 이름만 확인하고, 기록·등록·이름이 없으면 404', async () => {
  const { db, call } = await setup();
  try {
    const key = `CHZZK:${'e'.repeat(32)}`;
    assert.equal((await call(`/analytics/streamer/${encodeURIComponent(key)}`)).status, 404);
    const named = await call(`/analytics/streamer/${encodeURIComponent(key)}?name=${encodeURIComponent('테스트 채널')}`);
    const html = await named.text();
    assert.equal(named.status, 200);
    assert.match(html, /<title>테스트 채널 방송 통계 · 치지직/);
    assert.match(named.headers.get('X-Robots-Tag') || '', /noindex/);
    assert.doesNotMatch(html, /id="activity-bootstrap"/);
  } finally { db.sqlite.close(); }
});
