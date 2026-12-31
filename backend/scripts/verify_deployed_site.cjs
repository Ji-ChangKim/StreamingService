const SITE_URL = 'https://vdebut.live/robots.txt';
const USER_AGENT = 'VDebut-Deployment-Check/1.0';

// 쿼리, 응답 본문, 임의 헤더는 로그에 남기지 않는다.
function diagnostic(url, response) {
  const header = name => {
    const value = response.headers.get(name);
    return /^[a-zA-Z0-9_-]{1,100}$/.test(value || '') ? value : 'unknown';
  };
  return `GET ${new URL(url).pathname} HTTP ${response.status} CF-Ray=${header('CF-Ray')} CF-Mitigated=${header('CF-Mitigated')}`;
}

async function request(fetcher, url, headers) {
  try {
    return await fetcher(url, {
      method: 'GET', redirect: 'error', signal: AbortSignal.timeout(15000),
      headers: { 'User-Agent': USER_AGENT, ...headers },
    });
  } catch (error) {
    throw new Error(`GET ${new URL(url).pathname} 요청 실패: ${error.message}`);
  }
}

async function verifyDeployedSite(fetcher = globalThis.fetch) {
  const response = await request(fetcher, SITE_URL, { Accept: 'text/plain' });
  if (response.status !== 200 || !/^text\/plain(?:;|$)/i.test(response.headers.get('Content-Type') || '')) {
    throw new Error(`공개 주소 확인 실패: ${diagnostic(SITE_URL, response)}`);
  }
  const text = await response.text();
  if (!/^User-agent:\s*\*/m.test(text) || !/^Sitemap:\s*https:\/\/vdebut\.live\/sitemap\.xml\s*$/m.test(text)) {
    throw new Error(`예상한 VDébut robots.txt가 아닙니다. ${diagnostic(SITE_URL, response)}`);
  }
  return { url: SITE_URL, status: 200, verified: true, dbWritten: false };
}

// 동시에 여러 요청이 차단돼도 먼저 끝난 요청만 기록하고 나머지를 놓치지 않는다.
async function collect(checks) {
  const results = await Promise.allSettled(checks);
  const failures = results.filter(r => r.status === 'rejected');
  if (failures.length) throw new Error(failures.map(r => r.reason.message).join(' | '));
  return results.map(r => r.value);
}

async function verifyCalendarContract(fetcher = globalThis.fetch) {
  const stamp = Date.now();
  async function read(url) {
    const response = await request(fetcher, url, { 'Cache-Control': 'no-cache' });
    if (!response.ok) throw new Error(`캘린더 계약 확인 실패: ${diagnostic(url, response)}`);
    try {
      return await response.json();
    } catch {
      throw new Error(`JSON 응답 오류: ${diagnostic(url, response)}`);
    }
  }
  const [payload, calendar] = await collect([
    read('https://vdebut.live/api/v1/portal/profiles?version=3&verification=' + stamp),
    read('https://vdebut.live/api/v1/events?verification=' + stamp),
  ]);
  if (!Array.isArray(payload?.profiles) || !payload.profiles.length || !Array.isArray(calendar?.events)) {
    throw new Error('공개 프로필·달력 응답 형식 오류');
  }
  let checked = 0;
  for (const p of payload.profiles) {
    if (p.dateState === 'NONE') continue;
    const event = calendar.events.find(e => e.creator?.slug === p.slug);
    if (!event || event.type !== (p.debutKind || 'FIRST_DEBUT') || event.startAtUtc !== p.startAtUtc ||
        !event.links?.some(l => l.url === p.channelUrl)) {
      throw new Error(`공개 프로필·달력 불일치: ${encodeURIComponent(p.slug)}`);
    }
    checked++;
  }
  return { calendarContractVerified: true, profilesChecked: checked, dbWritten: false };
}

async function runWithRetry(run, attempts = 3, delayMs = 3000) {
  let lastError;
  for (let i = 1; i <= attempts; i++) {
    try { return await run(); } catch (error) {
      lastError = error;
      console.error(`[verify_deployed_site] 시도 ${i}/${attempts} 실패: ${error.message}`);
      if (i < attempts) await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

function verifyPublicSite(fetcher = globalThis.fetch) {
  return collect([verifyDeployedSite(fetcher), verifyCalendarContract(fetcher)]);
}

module.exports = { verifyDeployedSite, verifyCalendarContract, verifyPublicSite, runWithRetry, SITE_URL, USER_AGENT };

if (require.main === module) {
  runWithRetry(verifyPublicSite)
    .then(result => console.log(JSON.stringify(result)))
    .catch(() => { process.exitCode = 1; }); // 최종 시도의 상세 오류는 이미 기록했다.
}
