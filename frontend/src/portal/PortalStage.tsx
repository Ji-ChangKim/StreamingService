import { t, usePortalLocale } from './portalLocale';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { PortalProfile, PORTAL_PLATFORMS, portalDateKey, portalDay, portalMonth } from '../../../shared/portal';
import { DebutEvent } from '../types';
import { PlatformMiniSpotlight } from '../components/preview/PlatformMiniSpotlight';
import { HOME_INTRO } from '../../../shared/portalEditorial';
import { downloadPortalSchedule, PortalLink, PortalState } from './PortalUi';

import { CalendarDaysIcon, ArrowRightIcon } from '@animateicons/react/lucide';

// 숫자가 0에서 목표값까지 부드럽게 올라가는 카운트업 훅
function useCountUp(target: number, durationMs = 800): number {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (target <= 0) { setValue(0); return; }
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);
  return value;
}

// 띠배너용 오늘·다가오는 확정 데뷔 라인업 추출
function buildTickerItems(profiles: PortalProfile[], timezone: string, today: string) {
  return profiles
    .filter((p) => p.dateState === 'FIXED' && Number.isFinite(Date.parse(p.startAtUtc)) && portalDay(p, timezone) >= today)
    .sort((a, b) => a.startAtUtc.localeCompare(b.startAtUtc))
    .slice(0, 8)
    .map((p) => {
      const day = portalDay(p, timezone);
      const isToday = day === today;
      const time = p.debutTime || '00:00';
      const label = isToday ? `TODAY ${time}` : `${day.slice(5).replace('-', '/')} ${time}`;
      const platform = PORTAL_PLATFORMS.find((item) => item.id === p.platform)?.label || p.platform;
      return { slug: p.slug, name: p.displayName, label, isToday, platform };
    });
}

// 기존 쇼케이스가 사용하는 자료 형식으로 확정 일정만 연결한다.
function spotlightEvent(profile: PortalProfile): DebutEvent {
  return { id: profile.slug, title: `${profile.displayName} 데뷔 방송`, type: 'FIRST_DEBUT', creator: { id: profile.slug, slug: profile.slug, displayName: profile.displayName, avatarUrl: profile.avatarUrl, agency: profile.agency, countryCode: profile.countryCode, languages: profile.languages } as DebutEvent['creator'], startAtUtc: profile.startAtUtc, originalTimezone: profile.timezone, status: 'PUBLISHED', verificationStatus: profile.ownerVerified ? 'VERIFIED' : 'COMMUNITY_SUBMITTED', links: [{ platform: profile.platform, url: profile.channelUrl, isPrimary: true }], description: profile.description };
}

// 기존 무대 이미지·월/주 집계·플랫폼별 쇼케이스를 원본 자산과 함께 복원한다.
export const PortalStage = memo(function PortalStage({ profiles, timezone, loading, error, refresh, onNavigate }: {
  profiles: PortalProfile[]; timezone: string; loading: boolean; error: string; refresh: () => void; onNavigate: (path: string) => void;
}) {
  const language = usePortalLocale(); // 언어 변경은 화면 상태를 유지한 채 문구만 갱신한다.
  const stageRef = useRef<HTMLElement>(null);

  const today = portalDateKey(new Date(), timezone);
  const month = today.slice(0, 7);
  const midnight = new Date(`${today}T00:00:00Z`);
  const weekStart = new Date(midnight.getTime() - midnight.getUTCDay() * 86400000).toISOString().slice(0, 10);
  const weekEnd = new Date(Date.parse(`${weekStart}T00:00:00Z`) + 6 * 86400000).toISOString().slice(0, 10);
  const monthProfiles = profiles.filter((profile) => portalMonth(profile, timezone) === month);
  const weekProfiles = profiles.filter((profile) => { const day = portalDay(profile, timezone); return day && day >= weekStart && day <= weekEnd; });
  const events = profiles.filter((profile) => profile.dateState === 'FIXED').map(spotlightEvent);
  const tickerItems = useMemo(() => buildTickerItems(profiles, timezone, today), [profiles, timezone, today]);
  const weekCount = useCountUp(loading ? 0 : weekProfiles.length);
  const monthCount = useCountUp(loading ? 0 : monthProfiles.length);
  const download = (event: DebutEvent) => { const profile = profiles.find((value) => value.slug === event.id); if (profile) downloadPortalSchedule(profile); };
  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return <section ref={stageRef} onMouseMove={handleMouseMove} className="vd-home-stage" aria-label={t("신규 버튜버 데뷔 캘린더")}>
    {!loading && !error && tickerItems.length > 0 && (
      <div className="vd-home-ticker" aria-label={t("다가오는 데뷔 라인업")}>
        <div className="vd-ticker-track">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <PortalLink key={`${item.slug}-${idx}`} to={`/creator/${encodeURIComponent(item.slug)}`} onNavigate={onNavigate} className="vd-ticker-item">
              {item.isToday && <span className="vd-ticker-dot" aria-hidden="true" />}
              <b>{item.label}</b>
              <span>{item.name} ({t(item.platform)})</span>
            </PortalLink>
          ))}
        </div>
      </div>
    )}
    <div className="vd-home-intro">
      <span className="vd-home-eyebrow">Welcome! Virtual Debut Calendar</span>
      <h1><span className="vd-mask"><span className="vd-mask-in">{t("신규 버튜버 데뷔 캘린더")}</span></span></h1>
      <p>{t(HOME_INTRO)}</p>
      <div className="vd-home-actions">
        <a href="#debut-calendar" className="vd-button vd-primary vd-action-main">
          <CalendarDaysIcon size={17} />
          <span>{t("데뷔 일정 보기")}</span>
        </a>
        <PortalLink to="/upload" onNavigate={onNavigate} className="vd-button vd-action-sub">
          <span>{t("데뷔 일정 등록")}</span>
          <ArrowRightIcon size={15} />
        </PortalLink>
      </div>
    </div>
    {loading ? (
      <div className="vd-spotlight-skeleton-wrap" aria-busy="true" aria-label={t("데뷔 일정을 불러오는 중이에요")}>
        <div className="vd-strip-skeleton" />
        <div className="vd-spotlight-skeleton" />
      </div>
    ) : error ? <PortalState error title={t("일정을 불러오지 못했어요")} description={t("잠시 후 다시 시도해 주세요. 문제가 계속되면 문의 화면으로 알려주세요.")} action={<button type="button" className="vd-button" onClick={refresh}>{t("다시 시도")}</button>} /> : <>
      <div className="vd-home-strip">
        <div className="vd-strip-nums">
          <div className="vd-strip-stat">
            <span>{t("이번 주 등록 데뷔")}</span>
            <strong className="is-blue">{weekCount}{t("명")}</strong>
          </div>
          <div className="vd-strip-stat">
            <span>{t("{0}월 전체 데뷔", [Number(month.slice(5))])}</span>
            <strong>{monthCount}{t("명")}</strong>
          </div>
        </div>
        <div className="vd-platform-metrics">
          {PORTAL_PLATFORMS.map((platform) => {
            const count = monthProfiles.filter((profile) => profile.platform === platform.id).length;
            if (!count) return null;
            return (
              <div key={platform.id} className="vd-platform-pill">
                <img src={platform.icon} alt="" width={15} height={15} className="vd-platform-pill-icon" />
                <span className="vd-platform-pill-name">{platform.label}</span>
                <span className="vd-platform-pill-count">{t("{0}명", [count])}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="vd-spotlight-wrap is-loaded">
        <p className="vd-spotlight-label">{t("다가오는 데뷔 스포트라이트")}</p>
        <PlatformMiniSpotlight
          currentLang={language}
          allEvents={events}
          selectedTimezone={timezone}
          onNavigate={onNavigate}
          onDownloadICS={download}
        />
      </div>
    </>}
  </section>;
});
