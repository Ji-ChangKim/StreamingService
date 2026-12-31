const assert = require('node:assert/strict');
const { test } = require('node:test');
const { verifyDeployedSite, runWithRetry, SITE_URL, USER_AGENT } = require('../scripts/verify_deployed_site.cjs');

test('배포 검사는 플랫폼 데뷔가 첫 데뷔로 바뀌면 실패한다',async()=>{
 const {verifyCalendarContract}=require('../scripts/verify_deployed_site.cjs');
 const p={slug:'test',dateState:'FIXED',debutKind:'PLATFORM_DEBUT',startAtUtc:'2026-11-20T07:00:00Z',channelUrl:'https://www.sooplive.com/station/test'};
 const fake=type=>async url=>Response.json(url.includes('/profiles')?{profiles:[p]}:{events:[{creator:{slug:p.slug},type,startAtUtc:p.startAtUtc,links:[{url:p.channelUrl}]}]});
 await assert.rejects(verifyCalendarContract(fake('FIRST_DEBUT')),/불일치/);
 assert.equal((await verifyCalendarContract(fake('PLATFORM_DEBUT'))).profilesChecked,1);
});
const robots = 'User-agent: *\nAllow: /\nSitemap: https://vdebut.live/sitemap.xml\n';

// 실제 운영 요청 없이 배포 점검의 주소·메서드·식별자를 검증한다.
function assertStaticRequest(url, options) {
  return assert.deepEqual({ url, method: options.method, redirect: options.redirect, userAgent: options.headers['User-Agent'], hasSignal: options.signal instanceof AbortSignal }, { url: SITE_URL, method: 'GET', redirect: 'error', userAgent: USER_AGENT, hasSignal: true });
}
test('배포 점검은 운영 정적 파일에 식별 가능한 GET만 보낸다', () => verifyDeployedSite((url, options) => Promise.resolve(assertStaticRequest(url, options)).then(() => new Response(robots, { headers: { 'Content-Type': 'text/plain;charset=UTF-8' } }))).then((result) => assert.deepEqual(result, { url: SITE_URL, status: 200, verified: true, dbWritten: false })));

// Cloudflare의 403 응답과 200 차단 HTML 모두 실패해야 한다.
test('403과 요청 ID를 실패 원인으로 전달한다', () => assert.rejects(verifyDeployedSite(() => Promise.resolve(new Response('error code: 1010', { status: 403, headers: { 'CF-Ray': 'test-ray' } }))), /HTTP 403.*test-ray/));
test('200 HTML 응답도 성공으로 처리하지 않는다', () => assert.rejects(verifyDeployedSite(() => Promise.resolve(new Response('<html>challenge</html>', { headers: { 'Content-Type': 'text/html' } }))), /공개 주소 확인 실패/));
test('다른 사이트의 robots 내용은 거부한다', () => assert.rejects(verifyDeployedSite(() => Promise.resolve(new Response('User-agent: *\nSitemap: https://example.com/sitemap.xml', { headers: { 'Content-Type': 'text/plain' } }))), /예상한 VDébut/));
test('연결·인증서·시간 초과 오류는 숨기지 않는다', () => assert.rejects(verifyDeployedSite(() => Promise.reject(new Error('test-network-failure'))), /test-network-failure/));
test('일시적 실패 후 재시도에 성공하면 결과를 반환하고 최종 실패는 숨기지 않는다', async () => {
  let calls = 0;
  const ok = await runWithRetry(async () => { calls++; if (calls < 2) throw new Error('transient'); return 'ok'; }, 3, 1);
  assert.equal(ok, 'ok');
  assert.equal(calls, 2);
  await assert.rejects(runWithRetry(async () => { throw new Error('still-failing'); }, 2, 1), /still-failing/);
});

test('동시 403은 요청별 경로와 상태, Ray ID, 챌린지를 모두 기록하며 본문과 쿼리는 숨긴다', async () => {
  const { verifyPublicSite } = require('../scripts/verify_deployed_site.cjs');
  const routes = ['/robots.txt', '/api/v1/portal/profiles', '/api/v1/events'];
  const requests = [];
  const blocked = async (url, options) => {
    requests.push({ url, options });
    const i = routes.indexOf(new URL(url).pathname);
    return new Response('private challenge content', {
      status: 403, headers: { 'CF-Ray': 'ray-' + i, 'cf-mitigated': 'challenge' },
    });
  };
  await assert.rejects(verifyPublicSite(blocked), error => {
    for (const [i, route] of routes.entries()) {
      assert.ok(error.message.includes('GET ' + route + ' HTTP 403 CF-Ray=ray-' + i + ' CF-Mitigated=challenge'));
    }
    assert.doesNotMatch(error.message, /verification=|version=|private challenge content/);
    return true;
  });
  assert.deepEqual(requests.map(r => new URL(r.url).pathname), routes);
  for (const { url, options } of requests) {
    assert.equal(new URL(url).origin, 'https://vdebut.live');
    assert.equal(options.method, 'GET');
    assert.equal(options.redirect, 'error');
    assert.equal(options.headers['User-Agent'], USER_AGENT);
    assert.ok(options.signal instanceof AbortSignal);
  }
});

test('캘린더 API에서 200 차단 HTML과 Ray ID 없는 403도 거부한다', async () => {
  const { verifyCalendarContract } = require('../scripts/verify_deployed_site.cjs');
  await assert.rejects(verifyCalendarContract(async url => url.includes('/events')
    ? new Response('forbidden', { status: 403 })
    : new Response('<html>blocked</html>', { headers: { 'cf-ray': 'abc-ICN' } })),
  error => {
    assert.match(error.message, /profiles HTTP 200 CF-Ray=abc-ICN/);
    assert.match(error.message, /events HTTP 403 CF-Ray=unknown/);
    assert.doesNotMatch(error.message, /blocked|forbidden/);
    return true;
  });
});

test('독립 검사와 배포 직후 검사는 같은 스크립트를 사용하고 독립 검사는 수동 읽기 전용이다', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const workflow = name => fs.readFileSync(path.resolve(__dirname, '../../.github/workflows', name), 'utf8');
  const standalone = workflow('verify-public-site.yml');
  const command = 'run: node backend/scripts/verify_deployed_site.cjs';
  assert.ok(workflow('deploy.yml').includes(command));
  assert.deepEqual(standalone.match(/run: [^\r\n]+/g), [command]);
  assert.match(standalone, /on:\s+workflow_dispatch:\s+permissions:\s+contents: read\s+jobs:/);
  assert.match(standalone, /persist-credentials: false/);
  assert.doesNotMatch(standalone, /secrets\.|CLOUDFLARE_|environment:|wrangler|npm ci|npm install|needs:/);
});
