import { portalDay, type PortalProfile } from '../../../shared/portal';

export const opening = Date.parse('2027-01-01T00:00:00+09:00');
export const closing = Date.parse('2027-01-11T00:00:00+09:00');

export function newYearDebuts(profiles: PortalProfile[]) {
  return profiles.flatMap(profile => {
    // 시각 미정은 캘린더와 같은 공지 날짜를 유지한다.
    const day = portalDay(profile, 'Asia/Seoul');
    if (!/^2027-01-(0[1-9]|10)$/.test(day)) return [];
    const time = profile.dateState === 'FIXED'
      ? new Date(Date.parse(profile.startAtUtc) + 9 * 3600000).toISOString().slice(11, 16)
      : '';
    return [{ profile, day, time }];
  }).sort((a, b) => a.day.localeCompare(b.day) || (a.time || '24:00').localeCompare(b.time || '24:00')
    || a.profile.displayName.localeCompare(b.profile.displayName, 'ko'));
}
