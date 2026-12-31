import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import type { PortalProfile } from '../../../shared/portal';
import { PortalAvatar, PortalLink } from './PortalUi';
import { t, usePortalLocale } from './portalLocale';
import { opening, closing, newYearDebuts } from './newYearDebuts';
import './newYearPopup.css';

const key = 'vd:new-year:2027';
let dismissed = false;
function visible() {
  const now = Date.now();
  if (dismissed || now < opening || now >= closing) return false;
  try { return !sessionStorage.getItem(key); } catch { return true; }
}

export function NewYearPopup({ profiles, onNavigate }: {
  profiles: PortalProfile[]; onNavigate: (path: string) => void;
}) {
  usePortalLocale();
  const [active, setActive] = useState(visible);
  const dialog = useRef<HTMLDialogElement>(null);
  const entries = useMemo(() => active ? newYearDebuts(profiles) : [], [active, profiles]);
  const show = entries.length > 0;
  useEffect(() => {
    const now = Date.now();
    const remaining = (now < opening ? opening : closing) - now;
    if (dismissed || remaining <= 0 || remaining > 2147483647) return;
    const timer = window.setTimeout(() => setActive(visible()), remaining);
    return () => window.clearTimeout(timer);
  }, [active]);
  useEffect(() => {
    const el = dialog.current;
    if (!el || !show) return;
    el.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { el.close(); document.body.style.overflow = previous; };
  }, [show]);

  if (!show) return null;
  function dismiss() {
    dismissed = true;
    try { sessionStorage.setItem(key, '1'); } catch { /* 현재 화면의 닫기 상태는 유지한다. */ }
    dialog.current?.close();
    setActive(false);
  }
  return <dialog ref={dialog} className="vd-new-year" aria-labelledby="vd-ny-title"
    onCancel={event => { event.preventDefault(); dismiss(); }}>
    <div className="vd-ny-art">
      <button type="button" aria-label={t('닫기')} onClick={dismiss}><X size={20} /></button>
      <strong>2027</strong>
      <h2 id="vd-ny-title">{t('새해 복 많이 받으세요!!')}</h2>
    </div>
    <div className="vd-ny-heading"><h3>{t('신년 데뷔 버튜버')}</h3><span>01.01 – 01.10 · KST</span></div>
    <ul>{entries.map(({ profile, day, time }) => <li key={profile.slug}>
      <PortalLink to={`/creator/${encodeURIComponent(profile.slug)}`} onNavigate={path => { dismiss(); onNavigate(path); }}>
        <PortalAvatar profile={profile} />
        <b>{profile.displayName}</b>
        <time dateTime={time ? profile.startAtUtc : day}>{day.slice(5).replace('-', '.')} · {time || t('시간 미정')}</time>
        <ChevronRight size={16} aria-hidden="true" />
      </PortalLink>
    </li>)}</ul>
  </dialog>;
}
