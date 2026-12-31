const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const esbuild = require('esbuild');

function load(file) {
  const source = path.resolve(__dirname, file);
  const loaded = new Module(source, module);
  loaded._compile(esbuild.buildSync({ entryPoints: [source], bundle: true, platform: 'node', format: 'cjs', write: false }).outputFiles[0].text, source);
  return loaded.exports;
}

test('대표 주소는 언어만 유지하며 없는 소개·조회 실패·개인 화면은 검색에서 제외한다', () => {
  const { portalPageSeo } = load('./portalTranslationFixture.ts');
  const { PORTAL_INDEX_PATHS } = load('../../shared/siteSeo.ts');
  const descriptions = new Set();
  for (const route of PORTAL_INDEX_PATHS) {
    const ko = portalPageSeo(new URL(`https://vdebut.live${route}`));
    descriptions.add(ko.description);
    for (const language of ['ja', 'en']) {
      const seo = portalPageSeo(new URL(`https://vdebut.live${route}?lang=${language}&utm_source=test#content`));
      assert.equal(seo.canonical, `https://vdebut.live${route}?lang=${language}`);
      assert.notEqual(seo.description, ko.description, route);
    }
  }
  assert.equal(descriptions.size, PORTAL_INDEX_PATHS.length);
  assert.equal(portalPageSeo(new URL('https://vdebut.live/creators/?lang=ko')).canonical, 'https://vdebut.live/creators');
  for (const route of ['/creator/missing', '/unknown', '/admin', '/me/favorites', '/submissions/private']) {
    const seo = portalPageSeo(new URL(`https://vdebut.live${route}?key=private`));
    assert.match(seo.robots, /noindex/); assert.deepEqual(seo.alternates, []);
    assert.equal(new URL(seo.canonical).search, '');
  }
  assert.match(portalPageSeo(new URL('https://vdebut.live/creators'), undefined, { unavailable: true }).robots, /noindex/);
});

test('사이트맵은 검색 가능한 소개의 한국어 대표 주소와 다국어 안내 주소를 중복 없이 제공한다', () => {
  const { portalSitemap } = load('../../backend/src/services/portalPageService.ts');
  const { reviewedProfile } = load('../../shared/contentReview.ts');
  const profile = { slug: 'a&b', displayName: '테스트', description: '게임 방송을 진행합니다. '.repeat(12), source: 'REGISTERED', tags: [], languages: [] };
  const approved = reviewedProfile(profile, 'APPROVED', '2026-10-15');
  const xml = portalSitemap([approved, approved, { ...profile, slug: 'hidden' }]);
  const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  assert.equal(new Set(locations).size, locations.length);
  const canonical = 'https://vdebut.live/creator/a%26b';
  assert.deepEqual(locations.filter(url => url.includes('/creator/')), [canonical]);
  const { portalPageSeo } = load('./portalTranslationFixture.ts');
  for (const language of ['ko', 'ja', 'en']) {
    const seo = portalPageSeo(new URL(canonical + '?lang=' + language), approved);
    assert.equal(seo.canonical, canonical);
    assert.deepEqual(seo.alternates, []);
  }
  assert.doesNotMatch(xml, /hidden|<lastmod>|\/admin|\/me\/|\/submissions\//);
  assert.match(xml, /hreflang="x-default"/);
  const fallback = fs.readFileSync(path.resolve(__dirname, '../public/sitemap.xml'), 'utf8');
  assert.doesNotMatch(fallback, /<lastmod>|\?lang=ko/);
  const fallbackLocations = [...fallback.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(fallbackLocations.sort(), locations.filter(url => url !== canonical).sort());
  assert.doesNotMatch(fallback, /vdebut\.live\/(?:upload|creators\/register)/);
});

test('초기 HTML은 오래된 공유·구조화·언어 태그를 제거하고 한 벌만 제공한다', () => {
  const { renderPortalPage } = load('../../backend/src/services/portalPageService.ts');
  const { renderActivityPage } = load('../../backend/src/services/activityPageService.ts');
  const shell = '<html><head><title>old</title><meta name="twitter:title" content="OLD"><link rel="canonical" href="https://example.com"><link rel="alternate" hreflang="fr" href="https://example.com"><script type="application/ld+json">{"old":true}</script></head><body><div id="root"></div></body></html>';
  const portal = renderPortalPage(shell, new URL('https://vdebut.live/guide?lang=en&utm_source=test'));
  assert.equal((portal.match(/application\/ld\+json/g) || []).length, 1);
  assert.equal((portal.match(/rel="canonical"/g) || []).length, 1);
  assert.doesNotMatch(portal, /"old"|hreflang="fr"|content="OLD"/);
  const filters = { platform: 'ALL', from: '2026-10-01', to: '2026-10-15', channel: '', category: '' };
  const data = { meta: { ...filters }, streamer: null, summary: { streamers: 0, broadcasts: 0, minutes: 0 }, categories: [], broadcasts: [] };
  const activity = renderActivityPage(shell, new URL('https://vdebut.live/analytics?lang=ko'), filters, data);
  assert.match(activity, /name="robots" content="index,follow"/);
  assert.match(activity, /name="twitter:title" content="치지직·SOOP 방송 활동 통계/);
  assert.doesNotMatch(activity, /hreflang|"old"|content="OLD"/);
});

test('통계 대표 주소는 조회 조건과 추적 값을 제거하고 실제 필터 화면만 noindex로 둔다', () => {
  const { activitySeo, activityNoindex } = load('../../shared/activitySeo.ts');
  const data = { summary: { broadcasts: 1 }, streamer: null };
  const filters = { platform: 'CHZZK', channel: '' };
  assert.equal(activitySeo(filters, data).canonical, 'https://vdebut.live/analytics/chzzk');
  for (const query of ['lang=ko', 'lang=en&utm_source=site', 'back=%2Fcreators']) assert.equal(activityNoindex(new URL(`https://vdebut.live/analytics?${query}`), data), false);
  for (const query of ['search=test', 'from=2026-10-01', 'category=game', 'weekday=3&hour=10']) assert.equal(activityNoindex(new URL(`https://vdebut.live/analytics?${query}`), data), true);
  assert.equal(activityNoindex(new URL('https://vdebut.live/analytics'), null), true);
  assert.equal(activityNoindex(new URL('https://vdebut.live/analytics/missing'), data), true);
  assert.equal(activityNoindex(new URL('https://vdebut.live/analytics/streamer/bad'), data), true);
});

test('소개 API 실패나 손상된 응답은 정상 빈 목록으로 바뀌지 않는다', async () => {
  const { fetchPublicProfiles } = load('../src/portal/portalApi.ts');
  const original = global.fetch;
  try {
    global.fetch = async () => new Response('{"profiles":[]}', { status: 200 });
    assert.deepEqual(await fetchPublicProfiles(), []);
    for (const body of ['', '{broken', '{}', '{"profiles":null}']) {
      global.fetch = async () => new Response(body, { status: 200 });
      await assert.rejects(fetchPublicProfiles());
    }
    global.fetch = async () => new Response('{"error":"test error"}', { status: 503 });
    await assert.rejects(fetchPublicProfiles());
  } finally { global.fetch = original; }
});
