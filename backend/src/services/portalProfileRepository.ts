import { PortalProfile, portalWebUrl, portalChannelUrl, isAutoRegisteredChannelProfile, portalChannelKey } from '../../../shared/portal';
import { isPublicProfile } from '../../../shared/contentReview';

type LegacyRow = { slug: string; display_name: string; description: string; profile_image_url: string; agency_name: string; platform: PortalProfile['platform']; channel_url: string; country_code: string; x_url: string; debut_date: string; debut_time: string; timezone: string; start_at_utc: string };

// 외부 채널 검색·통계 조회로 자동 등록된 행은 데뷔 소개가 아니라 채널 등록 기록이다.
// 등록 시 채운 기본 소개 문구와 00:00 시각으로 구분한다.
export function isAnalyticsAutoRegisteredRow(row: { description?: string | null; display_name?: string | null; debut_time?: string | null }): boolean {
  return row.description === `${row.display_name} 스트리머의 채널입니다.` && row.debut_time === '00:00';
}

// 기존 정보는 확인되지 않은 언어나 국가를 추측하지 않고 변환한다.
export function legacyProfile(row: LegacyRow): PortalProfile {
  // 외부 채널 검색 등록 시 채운 저장 시각을 실제 데뷔 일정으로 오인하지 않는다.
  const registrationOnly = isAnalyticsAutoRegisteredRow(row);
  const dateUnknown = /\[일정 미정\]|\[날짜 미정\]|\[미정\]/.test(row.description || '') || !row.start_at_utc;
  const timeUnknown = /\[시간 미정\]/.test(row.description || '');
  return { slug: row.slug, displayName: row.display_name, description: row.description || '', avatarUrl: portalWebUrl(row.profile_image_url || ''),
    agency: row.agency_name || '', platform: row.platform, channelUrl: portalChannelUrl(row.channel_url || '', row.platform),
    countryCode: row.country_code === 'EN' ? '' : row.country_code || '', languages: [], tags: [], xUrl: portalWebUrl(row.x_url || ''),
    dateState: registrationOnly ? 'NONE' : timeUnknown ? 'TIME_TBD' : dateUnknown ? 'DATE_TBD' : 'FIXED', debutDate: registrationOnly ? '' : row.debut_date || '', debutTime: registrationOnly ? '' : row.debut_time || '',
    timezone: row.timezone || 'Asia/Seoul', startAtUtc: row.start_at_utc || '', targetMonth: (row.debut_date || row.start_at_utc || '').slice(0, 7), ownerVerified: false, source: 'EXISTING' };
}

// 기존 공개 프로필과 직접 등록된 프로필을 같은 주소·채널 기준으로 통합한다.
export async function readPortalProfiles(db: D1Database): Promise<PortalProfile[]> {
  const [legacy, additions] = await Promise.all([db.prepare(`SELECT i.slug,i.display_name,i.description,i.profile_image_url,i.agency_name,i.country_code,i.x_url,i.debut_date,i.debut_time,i.timezone,i.start_at_utc,c.platform,c.channel_url FROM streamerChannel_info i JOIN streamerChannel c ON c.id=i.channel_id WHERE i.slug IS NOT NULL AND i.slug != ''`).all<LegacyRow>(), db.prepare('SELECT data FROM portal_profiles').all<{ data: string }>()]);
  const profiles = new Map((legacy.results || []).map((row) => [row.slug, legacyProfile(row)]));
  for (const row of additions.results || []) {
    const profile = parseProfile(row.data);
    if (profile) profiles.set(profile.slug, profile);
  }
  return [...profiles.values()];
}

// 단건 프로필 조회 시 전체 풀스캔을 방지하고 기본키(PK) 및 인덱스로 직접 조회한다 (단일 책임).
export async function readPortalProfileBySlug(db: D1Database, slug: string): Promise<PortalProfile | null> {
  if (!slug) return null;
  const addition = await db.prepare('SELECT data FROM portal_profiles WHERE slug = ?').bind(slug).first<{ data: string }>();
  if (addition?.data) {
    try {
      return JSON.parse(addition.data) as PortalProfile;
    } catch {
      // JSON 파싱 실패 시 레거시 조회를 진행한다.
    }
  }
  const legacy = await db.prepare(
    `SELECT i.slug,i.display_name,i.description,i.profile_image_url,i.agency_name,i.country_code,i.x_url,i.debut_date,i.debut_time,i.timezone,i.start_at_utc,c.platform,c.channel_url
     FROM streamerChannel_info i
     JOIN streamerChannel c ON c.id=i.channel_id
     WHERE i.slug = ? LIMIT 1`
  ).bind(slug).first<LegacyRow>();
  return legacy ? legacyProfile(legacy) : null;
}

// 관리자 원문 조회와 공개 목록을 분리해 검토 보류 자료의 우회 노출을 막는다.
export async function readPublicPortalProfiles(db: D1Database): Promise<PortalProfile[]> {
  // 자동 등록 채널 기록은 탐색 목록·사이트맵·캘린더에 넣지 않는다. 개별 주소는 상세 조회로 계속 열린다.
  return (await readPortalProfiles(db)).filter((profile) => isPublicProfile(profile) && !isAutoRegisteredChannelProfile(profile));
}

// 홈 첫 HTML용: 데뷔 시각이 기간 안에 있는 공개 소개만 읽는다.
// 전체 채널 행을 읽지 않도록 기존 소개는 start_at_utc 색인으로 좁히고, 직접 등록 소개는 덮어쓰기 규칙을 지키려 모두 읽은 뒤 기간으로 거른다.
export async function readPublicPortalProfilesBetween(db: D1Database, fromIso: string, toIso: string): Promise<PortalProfile[]> {
  const [legacy, additions] = await Promise.all([
    db.prepare(`SELECT i.slug,i.display_name,i.description,i.profile_image_url,i.agency_name,i.country_code,i.x_url,i.debut_date,i.debut_time,i.timezone,i.start_at_utc,c.platform,c.channel_url
      FROM streamerChannel_info i JOIN streamerChannel c ON c.id=i.channel_id
      WHERE i.start_at_utc >= ? AND i.start_at_utc < ? AND i.slug IS NOT NULL AND i.slug != ''`).bind(fromIso, toIso).all<LegacyRow>(),
    db.prepare('SELECT data FROM portal_profiles').all<{ data: string }>(),
  ]);
  const profiles = new Map((legacy.results || []).map((row) => [row.slug, legacyProfile(row)]));
  for (const row of additions.results || []) { try { const profile = JSON.parse(row.data) as PortalProfile; profiles.set(profile.slug, profile); } catch { /* 잘못된 행은 건너뛴다. */ } }
  const from = Date.parse(fromIso), to = Date.parse(toIso);
  return [...profiles.values()].filter((profile) => {
    // 시간 미정 일정은 데뷔 날짜(한국 시간 0시)로 기간을 판정한다.
    const at = profile.dateState === 'TIME_TBD' ? Date.parse(`${profile.debutDate}T00:00:00+09:00`) : Date.parse(profile.startAtUtc || '');
    return Number.isFinite(at) && at >= from && at < to && profile.dateState !== 'NONE' && profile.dateState !== 'DATE_TBD'
      && isPublicProfile(profile) && !isAutoRegisteredChannelProfile(profile);
  });
}

// 직접 URL·검색 메타데이터·구형 API에도 같은 공개 기준을 적용한다.
export async function readPublicPortalProfileBySlug(db: D1Database, slug: string): Promise<PortalProfile | null> {
  return Promise.resolve(await readPortalProfileBySlug(db, slug)).then((profile) => profile && isPublicProfile(profile) ? profile : null);
}

// 깨진 행 하나로 다른 채널의 집계가 중단되지 않도록 개별 행을 검증한다.
function parseProfile(data: string): PortalProfile | null {
  try {
    const p = JSON.parse(data) as PortalProfile;
    return typeof p?.slug === 'string' && typeof p.displayName === 'string' && Array.isArray(p.tags) ? p : null;
  } catch { return null; }
}

// 채널 상세는 대표 채널 매핑과 소개 기본키를 먼저 사용한다.
// 별칭과 추가 채널은 별도의 색인이 없으므로 일치 후보만 가져와 공개 여부와 ID를 다시 확인한다.
export async function readBoardProfiles(db: D1Database, key?: string): Promise<PortalProfile[]> {
  const accept = (profile: PortalProfile) => {
    try {
      return !!profile.slug.trim() && !isAutoRegisteredChannelProfile(profile) && isPublicProfile(profile)
        && (!key || profileKeys(profile).includes(key));
    } catch { return false; }
  };
  if (key) {
    const mapped = await db.prepare(`SELECT p.slug,p.data FROM portal_profile_channels c
      JOIN portal_profiles p ON p.slug = c.slug WHERE c.channel_key = ?`).bind(key).first<{slug: string; data: string}>()
      .catch((error: unknown) => {
        // 이전 스키마에서는 아래 공개 소개의 주소 대조를 그대로 수행한다.
        if (/no such table: (?:main\.)?portal_profile_channels\b/i.test(String(error))) return null;
        throw error;
      });
    if (mapped) {
      const profile = parseProfile(mapped.data);
      if (profile && profile.slug === mapped.slug && accept(profile)) return [profile];
    }
  }
  const [platform, id] = key?.split(':') || [];
  const legacySql = `SELECT i.slug,i.display_name,i.description,i.profile_image_url,i.agency_name,i.country_code,i.x_url,
    i.debut_date,i.debut_time,i.timezone,i.start_at_utc,c.platform,c.channel_url
    FROM streamerChannel c JOIN streamerChannel_info i ON c.id=i.channel_id
    WHERE i.slug IS NOT NULL AND i.slug != '' AND c.platform IN ('CHZZK','SOOP')
      AND NOT EXISTS (SELECT 1 FROM portal_profiles p WHERE p.slug = i.slug)
      AND NOT (COALESCE(i.description,'') = i.display_name || ' 스트리머의 채널입니다.' AND COALESCE(i.debut_time,'') = '00:00')`;
  if (key) {
    const urls = platform === 'CHZZK' ? [`https://chzzk.naver.com/${id}`, `https://chzzk.naver.com/live/${id}`]
      : [`https://www.sooplive.com/station/${id}`, `https://www.sooplive.co.kr/station/${id}`,
        `https://ch.sooplive.co.kr/${id}`, `https://bj.afreecatv.com/${id}`];
    const exact = await db.prepare(legacySql + ` AND c.platform = ? AND c.channel_url IN (${urls.map(() => '?').join(',')})`)
      .bind(platform, ...urls).all<LegacyRow>();
    const matches = exact.results.map(legacyProfile).filter(accept);
    if (matches.length) return matches;
  }
  const legacy = key ? db.prepare(legacySql + ' AND c.platform = ? AND instr(lower(c.channel_url), ?) > 0').bind(platform, id) : db.prepare(legacySql);
  const additions = key ? db.prepare('SELECT slug,data FROM portal_profiles WHERE instr(lower(data), ?) > 0').bind(id)
    : db.prepare('SELECT slug,data FROM portal_profiles');
  const [oldRows, newRows] = await Promise.all([legacy.all<LegacyRow>(), additions.all<{slug: string; data: string}>()]);
  const profiles = oldRows.results.map(legacyProfile).filter(accept);
  for (const row of newRows.results) {
    const p = parseProfile(row.data);
    if (p && p.slug === row.slug && accept(p)) profiles.push(p);
  }
  return profiles;
}

export function profileKeys(profile: PortalProfile) {
  const extra = Array.isArray(profile.additionalChannels) ? profile.additionalChannels : [];
  return [profile, ...extra].flatMap(c => c && (c.platform === 'CHZZK' || c.platform === 'SOOP') && typeof c.channelUrl === 'string'
    ? [portalChannelKey(c.channelUrl, c.platform)] : []).filter(Boolean);
}
