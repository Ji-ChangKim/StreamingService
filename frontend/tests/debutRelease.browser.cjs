// Run after npm run build --prefix frontend, using an existing Playwright and Chrome.
// STATISTICS_PLAYWRIGHT_MODULE may point to an external Playwright package.
// Set CHROME_PATH to override the system Chrome channel. No server or live data needed.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { chromium } = require(process.env.STATISTICS_PLAYWRIGHT_MODULE || 'playwright');

const dist = path.resolve(__dirname, '../dist');
const origin = 'http://localhost';
const profiles = ['fixed', 'pending'].map((slug, i) => ({
  slug, displayName: i ? '미정테스트' : '확정테스트', description: '브라우저 검증용',
  avatarUrl: '', agency: '개인세', platform: 'SOOP', channelUrl: 'https://example.invalid/' + slug,
  countryCode: 'KR', languages: [], tags: [], xUrl: '', timezone: 'Asia/Seoul',
  dateState: i ? 'TIME_TBD' : 'FIXED', debutDate: '2027-01-02', debutTime: i ? '' : '10:00',
  startAtUtc: i ? '' : '2027-01-02T01:00:00.000Z', targetMonth: '2027-01',
  ownerVerified: false, source: 'EXISTING',
}));

const points = Array.from({ length: 24 }, (_, hour) => ({
  label: hour + '시', chzzk: hour <= 11 ? hour + 1 : null, soop: null, usual: null,
}));
const board = {
  availability: { coverageDays: 1, platformReady: { CHZZK: true, SOOP: false } },
  samples: [{ platform: 'CHZZK', count: 1, partial: false, observedAt: null }],
  nowViewers: 12, asOf: '2026-12-31T02:00:00Z', nextAt: '2026-12-31T02:20:00Z',
  platforms: [{ platform: 'CHZZK', viewers: 12, usualCount: 0, usualDelta: null, peakToday: 12, bigCount: 0 }],
  summary: '브라우저 검증용', trend: { today: points, yesterday: [], d7: [], d30: [] },
  games: { now: [], today: [], d7: [] }, rising: [], nonGame: [], tags: [], tagsAsOf: null, channels: [],
};

async function serve(route) {
  const request = route.request();
  const url = new URL(request.url());
  if (url.origin !== origin || request.method() !== 'GET') return route.abort();
  if (url.pathname === '/api/v1/portal/profiles') return route.fulfill({ json: { profiles } });
  if (url.pathname === '/api/analytics/board') return route.fulfill({ json: board });
  if (url.pathname.startsWith('/api/')) return route.fulfill({ status: 503, json: {} });
  const file = path.join(dist, request.isNavigationRequest() ? 'portal.html' : decodeURIComponent(url.pathname));
  if (!file.startsWith(dist + path.sep) || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) return route.abort();
  return route.fulfill({ path: file });
}

async function checkAnchor(page, hash, selector) {
  await page.waitForURL(origin + '/' + hash);
  // Wait for native smooth scrolling to settle before measuring the sticky header.
  if (hash === '#debut-calendar') await page.waitForFunction(() => window.scrollY > 0);
  const rect = await page.evaluate(async target => {
    let stable = 0;
    for (let frame = 0; frame < 150 && stable < 6; frame++) {
      const before = scrollY;
      await new Promise(requestAnimationFrame);
      stable = before === scrollY ? stable + 1 : 0;
    }
    const header = document.querySelector('.vd-header').getBoundingClientRect();
    const item = document.querySelector(target).getBoundingClientRect();
    return { header: header.bottom, top: item.top, height: innerHeight, stable };
  }, selector);
  console.log(hash, rect);
  assert.ok(rect.stable >= 6 && rect.top >= rect.header - 1 && rect.top < rect.height, selector);
}

async function calendar(page, activate) {
  await page.goto(origin);
  await page.locator('a[href="#vd-main"]').press('Enter');
  await checkAnchor(page, '#vd-main', '#vd-main');
  await activate(page.locator('a[href="#debut-calendar"]').first());
  await checkAnchor(page, '#debut-calendar', '.vd-month-label');
  const month = page.locator('input[type=month]');
  assert.equal(await month.inputValue(), '2026-12');
  await activate(page.getByRole('button', { name: '주간', exact: true }));
  const upcoming = page.locator('section.vd-section').filter({ hasText: '다가오는 데뷔' });
  const card = slug => upcoming.locator('a[href*="/creator/' + slug + '"]').first();
  for (const profile of profiles) await card(profile.slug).waitFor();
  const day = page.locator('.vd-day-open[aria-label^="2027-01-02"]');
  assert.match(await day.getAttribute('aria-label'), /데뷔 2명/);
  await activate(day);
  const dialog = page.getByRole('dialog');
  assert.match(await dialog.innerText(), /10:00/);
  assert.match(await dialog.innerText(), /시간 미정/);
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  assert.equal(await month.inputValue(), '2027-01');
  for (const profile of profiles) await card(profile.slug).waitFor();
  await activate(card('fixed'));
}

async function favorite(page, activate) {
  const button = name => page.getByRole('button', { name, exact: true }).first();
  const save = button('확정테스트 관심 저장');
  await save.waitFor();
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === 'vd:favorites') throw new DOMException('test', 'QuotaExceededError');
      return original.call(this, key, value);
    };
    window.restoreStorage = () => { Storage.prototype.setItem = original; };
  });
  await activate(save);
  const error = page.locator('.favorite-error[role=alert]');
  await error.waitFor();
  assert.equal(await save.getAttribute('aria-pressed'), 'false');
  assert.equal(await page.evaluate(() => localStorage.getItem('vd:favorites')), null);
  await page.evaluate(() => window.restoreStorage());
  await activate(save);
  await error.waitFor({ state: 'hidden' });
  assert.equal(await button('확정테스트 관심 해제').getAttribute('aria-pressed'), 'true');
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('vd:favorites'))), ['fixed']);
}

async function chart(page, mobile) {
  await page.goto(origin + '/analytics');
  const summary = page.locator('.ab-values summary').first();
  await summary.press('Enter');
  const values = page.locator('.ab-values ul').first();
  await values.waitFor();
  assert.match(await values.innerText(), /11시/);
  if (mobile) {
    await summary.tap();
    await values.waitFor({ state: 'hidden' });
    const region = page.locator('.ab-chart-wrap').first();
    assert.equal(await region.getAttribute('tabindex'), '0');
    await region.press('ArrowRight');
    await page.waitForFunction(() => document.querySelector('.ab-chart-wrap').scrollLeft > 0);
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}

for (const width of [400, 1440, 360, 768]) {
  test('KST 연말 주간 · 앵커 · 관심 저장 재시도 · 차트 ' + width + 'px', { timeout: 45000 }, async t => {
    const mobile = width < 500;
    const browser = await chromium.launch(process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
    t.after(() => browser.close());
    const page = await browser.newPage({
      viewport: { width, height: 900 }, locale: 'ko-KR', timezoneId: 'Asia/Seoul',
      isMobile: mobile, hasTouch: mobile, serviceWorkers: 'block',
    });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.setDefaultTimeout(6000);
    await page.clock.setFixedTime(new Date('2026-12-31T02:10:00Z'));
    await page.route('**/*', serve);
    const activate = locator => mobile ? locator.tap() : locator.press('Enter');
    await calendar(page, activate);
    await favorite(page, activate);
    await chart(page, mobile);
    assert.deepEqual(errors, []);
  });
}

test('640px 헤더와 캘린더는 언어 변경 후에도 메뉴와 선택한 플랫폼을 유지한다', { timeout: 30000 }, async t => {
  const browser = await chromium.launch(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 640, height: 900 }, serviceWorkers: 'block' });
  await page.route('**/*', serve);
  await page.goto(origin + '/?lang=ko');
  const filters = page.locator('.vd-platform-filter');
  await filters.getByRole('button', { name: '치지직', exact: true }).click();
  for (const lang of ['ja', 'en', 'ko']) {
    await page.selectOption('.vd-language', lang);
    await page.waitForFunction(value => document.documentElement.lang === value, lang);
    const label = lang === 'ko' ? '치지직' : 'CHZZK';
    await filters.getByRole('button', { name: label, pressed: true, exact: true }).waitFor();
    const fits = await page.locator('.vd-header-inner').evaluate(async header => {
      await document.fonts.ready;
      const parts = [...header.children].map(el => el.getBoundingClientRect());
      return header.scrollWidth <= header.clientWidth && parts.every((rect, i) =>
        rect.width > 0 && rect.right <= innerWidth && (!i || rect.left >= parts[i - 1].right));
    });
    assert.ok(fits, lang);
  }
});

test('공개 상세 탭에서 소개, 팬 안내, 공지와 원본 다시보기를 실제로 연다', { timeout: 30000 }, async t => {
  const browser = await chromium.launch(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
  t.after(() => browser.close());
  const page = await browser.newPage({ serviceWorkers: 'block' });
  const replay = { provider: 'CHZZK', kind: 'REPLAY', url: 'https://chzzk.naver.com/video/123456', title: '첫 방송 기록' };
  const profile = { ...profiles[1], description: '게임과 소통을 소개합니다.', fanGuide: '공식 안내', media: [replay],
    notices: [{ title: '공식 소식', url: 'https://example.com/news' }] };
  const videos = [
    { provider: 'YOUTUBE', kind: 'COVER', url: 'https://youtu.be/MZNKiadMo3U', title: '제육감' },
    { provider: 'YOUTUBE', kind: 'GROUP_PV', url: 'https://youtu.be/tlCeLkw8Upc', title: 'ABYSS 공통 PV' },
  ];
  await page.route('**/*', serve);
  await page.route(origin + '/api/v1/portal/profiles/pending/detail', r => r.fulfill({ json: {
    profile, broadcast: { state: 'OFFLINE' },
    channelMedia: { videos: { state: 'AVAILABLE', items: videos }, clips: { state: 'AVAILABLE', items: [] } },
  } }));
  page.setDefaultTimeout(5000);
  await page.goto(origin + '/creator/pending?lang=ko');
  const tabs = page.locator('.wiki-tabs');
  await tabs.waitFor();
  await page.getByText(profile.description, { exact: true }).waitFor();
  assert.deepEqual(await page.locator('.vd-media .vd-vg b').allTextContents(), [replay.title, ...videos.map(v => v.title)]);
  assert.equal(await page.locator('.vd-media iframe').count(), 0);
  assert.equal(await page.locator('.vd-media .vd-vg').first().getAttribute('href'), replay.url);
  await page.getByText('공식 안내', { exact: true }).waitFor();
  assert.equal(await page.locator('.vd-story time').count(), 0);
  assert.match(await page.locator('.vd-story').innerText(), /2027-01-02.*시간 미정/);
  await tabs.getByText('방송 기록').click();
  const news = page.locator('.timeline');
  await news.getByText('공식 소식').first().waitFor();
  assert.equal(await news.locator('a').last().getAttribute('href'), profile.notices[0].url);
  await tabs.getByText('소개', { exact: true }).click();
  await page.getByText(profile.description, { exact: true }).waitFor();
});

test('신년 팝업은 KST 기준 날짜가 정해진 데뷔만 보여주고 닫기와 상세 이동을 유지한다', { timeout: 35000 }, async t => {
  const browser = await chromium.launch(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
  t.after(() => browser.close());
  const entries = [
    { ...profiles[0], slug: 'before', startAtUtc: '2026-12-31T14:59:59Z' },
    { ...profiles[0], slug: 'first', startAtUtc: '2026-12-31T15:00:00Z' },
    profiles[1],
    { ...profiles[0], slug: 'last', startAtUtc: '2027-01-10T14:59:59Z' },
    { ...profiles[0], slug: 'after', startAtUtc: '2027-01-10T15:00:00Z' },
    { ...profiles[1], slug: 'unknown', dateState: 'DATE_TBD' },
  ];
  for (const [date, action] of [
    ['2026-12-31T14:59:59Z', 'hidden'], ['2027-01-01T00:00:00+09:00', 'escape'],
    ['2027-01-10T23:59:59+09:00', 'visit'], ['2027-01-11T00:00:00+09:00', 'hidden'],
  ]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    page.setDefaultTimeout(5000);
    await page.clock.setFixedTime(new Date(date));
    await page.route('**/*', serve);
    await page.route(origin + '/api/v1/portal/profiles?*', r => r.fulfill({ json: { profiles: entries } }));
    await page.goto(origin + '/?lang=ko');
    const popup = page.locator('dialog.vd-new-year');
    await page.locator('.vd-platform-filter').waitFor();
    if (action !== 'hidden') {
      await popup.waitFor();
      assert.deepEqual(await popup.locator('a').evaluateAll(links => links.map(a => a.pathname)),
        ['/creator/first', '/creator/pending', '/creator/last']);
      assert.match(await popup.innerText(), /01.02 · 시간 미정/);
      if (action === 'escape') await page.keyboard.press('Escape');
      else {
        await popup.locator('a').first().click();
        await page.waitForURL('**/creator/first?lang=ko');
        await page.goBack();
      }
      await page.reload();
      await page.locator('.vd-platform-filter').waitFor();
    }
    assert.equal(await popup.count(), 0);
    await page.close();
  }
});
