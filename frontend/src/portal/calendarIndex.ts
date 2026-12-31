import { PortalProfile, portalDay, portalMonth } from '../../../shared/portal';

// 현재 목록의 날짜를 한 번만 변환하고 날짜·월별 참조를 모은다.
export function buildCalendarIndex(profiles: PortalProfile[], timezone: string) {
  const byDay = new Map<string, PortalProfile[]>();
  const byMonth = new Map<string, PortalProfile[]>();
  const days = new Map<string, string>();
  for (const profile of profiles) {
    const day = portalDay(profile, timezone);
    const month = day ? day.slice(0, 7) : portalMonth(profile, timezone);
    days.set(profile.slug, day);
    if (day) { const group = byDay.get(day) || []; group.push(profile); byDay.set(day, group); }
    if (month) { const group = byMonth.get(month) || []; group.push(profile); byMonth.set(month, group); }
  }
  for (const group of byDay.values()) group.sort(compareTime);
  return { byDay, byMonth, days };
}

// 공통 필터를 달력·예정자·미정 목록에 동일하게 적용한다.
export function filterPortalProfiles(profiles: PortalProfile[], platform: string, country: string): PortalProfile[] {
  return profiles.filter((p) => (platform === 'ALL' || p.platform === platform) && (country === 'ALL' || p.countryCode === country));
}

// 주간은 연·월과 관계없이 보이는 일요일부터 토요일까지로 한정한다.
export function calendarRange(index: ReturnType<typeof buildCalendarIndex>, selected: string, view: 'week' | 'month', today: string) {
  const month = selected.slice(0, 7);
  const date = new Date(selected + 'T00:00:00Z');
  const start = date.getTime() - date.getUTCDay() * 86400000;
  const weekDays = Array.from({ length: 7 }, (_, i) => new Date(start + i * 86400000).toISOString().slice(0, 10));
  const profiles = view === 'week' ? weekDays.flatMap(day => index.byDay.get(day) || []) : index.byMonth.get(month) || [];
  const past = view === 'week' ? weekDays[6] < today : month < today.slice(0, 7);
  const undecided = profiles.filter(p => p.dateState === 'DATE_TBD');
  const ordered = profiles.filter(p => p.dateState !== 'DATE_TBD' && (past || index.days.get(p.slug)! >= today))
    .sort((a, b) => index.days.get(a.slug)!.localeCompare(index.days.get(b.slug)!) || compareTime(a, b));
  return { weekDays, count: profiles.length, past, ordered, undecided };
}

function compareTime(a: PortalProfile, b: PortalProfile) {
  return Number(a.dateState === 'TIME_TBD') - Number(b.dateState === 'TIME_TBD')
    || a.startAtUtc.localeCompare(b.startAtUtc) || a.slug.localeCompare(b.slug);
}
