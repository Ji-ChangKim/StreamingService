import { useId, useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import type { BoardChannel } from '../../../../../shared/analyticsBoard';
import { activityStreamerPath } from '../../../../../shared/activitySeo';

const HOUR = 3600000;
export const PLATFORM_ICON = {
  // 파일 이름에 공백이 있는 원본은 운영 정적 파일 경로에서 찾지 못해, 같은 공식 원본인 chzzk_icon.png를 쓴다.
  CHZZK: { src: '/icons/chzzk_icon.png', w: 18, h: 18, name: '치지직' },
  SOOP: { src: '/icons/soop/soop_symbol_blue.svg', w: 24, h: 14, name: 'SOOP' },
} as const;

// 이름 뒤 조사: 받침이 있으면 '이', 없으면 '가'(한글이 아닌 끝 글자는 '가').
export function subjectJosa(name: string): string {
  const code = name.trim().charCodeAt(name.trim().length - 1) - 0xAC00;
  return code >= 0 && code <= 11171 && code % 28 !== 0 ? '이' : '가';
}

export const num =(n: number | null | undefined) => (n ?? 0).toLocaleString('ko-KR');
export const people = (n: number | null | undefined) => `${num(Math.round(n ?? 0))}명`;
export const gamePath = (name: string) => `/analytics/game/${encodeURIComponent(name)}`;
export const tagPath = (tag: string) => `/analytics/tag/${encodeURIComponent(tag.replace(/^#/, ''))}`;

// 회차 시각을 "오늘 오후 9시 30분 기준"처럼 한국 시간으로 적는다.
export function asOfLabel(asOf: string | null): string {
  if (!asOf) return '';
  const kst = new Date(Date.parse(asOf) + 9 * HOUR);
  const today = new Date(Date.now() + 9 * HOUR).toISOString().slice(0, 10);
  const hour = kst.getUTCHours();
  const minute = kst.getUTCMinutes();
  const clock = `${hour < 12 ? '오전' : '오후'} ${hour % 12 === 0 ? 12 : hour % 12}시${minute ? ` ${minute}분` : ''}`;
  const day = kst.toISOString().slice(0, 10) === today ? '오늘' : `${kst.getUTCMonth() + 1}월 ${kst.getUTCDate()}일`;
  return `${day} ${clock} 기준`;
}

// 10분 회차가 바뀐 뒤 새로고침·탭 복귀·다음 확인 때 새 집계를 받아 교체한다(정의서 5.10).
const SLOT = 10 * 60000;
export function useHourlyData<T extends { asOf: string | null; nextAt: string }>(url: string | null) {
  const blank = { url, data: null, error: '', loading: Boolean(url), missing: false };
  const [result, setState] = useState<{ url: string | null; data: T | null; error: string; loading: boolean; missing: boolean }>(blank);
  const state = result.url === url ? result : blank;
  const pending = useRef<AbortController | null>(null);
  const load = useCallback(async () => {
    if (!url || pending.current) return;
    const request = new AbortController();
    pending.current = request;
    const timeout = window.setTimeout(() => request.abort(), 20000);
    setState(s => ({ url, data: s.url === url ? s.data : null, loading: true, error: '', missing: false }));
    try {
      const response = await fetch(url, { signal: request.signal, headers: { Accept: 'application/json' } });
      if (pending.current !== request) return;
      if (response.status === 404) { setState({ url, data: null, error: '', loading: false, missing: true }); return; }
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json() as T;
      if (pending.current === request) setState({ url, data, error: '', loading: false, missing: false });
    } catch {
      if (pending.current === request) setState(s => ({ ...s, loading: false, error: '방송 통계를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.' }));
    } finally {
      window.clearTimeout(timeout);
      if (pending.current === request) pending.current = null;
    }
  }, [url]);
  useEffect(() => {
    void load();
    return () => { pending.current?.abort(); pending.current = null; };
  }, [load]);
  useEffect(() => {
    const data = state.data;
    if (!data) return;
    const slot = Math.floor(Date.now() / SLOT) * SLOT;
    // 이번 회차가 아직 모이지 않았으면 1분 뒤 다시, 아니면 다음 회차 1분 뒤(수집이 끝난 뒤)에 확인한다.
    const due = data.asOf && Date.parse(data.asOf) < slot ? Date.now() + 60000 : Date.parse(data.nextAt) + 60000;
    const check = () => { if (document.visibilityState === 'visible' && Date.now() >= due) void load(); };
    const timer = window.setInterval(check, 30000);
    document.addEventListener('visibilitychange', check);
    window.addEventListener('focus', check);
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', check); window.removeEventListener('focus', check); };
  }, [state.data, load]);
  const reload = () => {
    pending.current?.abort();
    pending.current = null;
    return load();
  };
  return { ...state, reload };
}

// 데이터가 아직 없는 선택지는 음영 처리하고 누를 수 없게 한다. 데이터가 쌓이면 자동으로 켜진다(정의서 5.12).
export type SegOption<T extends string> = [T, string] | [T, string, { disabled?: boolean; hint?: string } | undefined];
export function Seg<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: Array<SegOption<T>>; onChange: (value: T) => void }) {
  return <div className="ab-seg" role="group" aria-label={label}>{options.map(([id, text, opt]) => <button key={id} type="button" aria-pressed={value === id} disabled={Boolean(opt?.disabled)} title={opt?.disabled ? opt.hint : undefined} onClick={() => onChange(id)}>{text}</button>)}</div>;
}

// 기간 선택지를 '수집된 날 수'로 켜고 끈다.
export function needDays(coverage: number, need: number) {
  return coverage >= need ? undefined : { disabled: true, hint: `기록이 ${need}일 쌓이면 볼 수 있어요 (지금 ${coverage}일)` };
}

export function PlatformIcon({ platform }: { platform: 'CHZZK' | 'SOOP' }) {
  const icon = PLATFORM_ICON[platform];
  return <img src={icon.src} alt="" width={icon.w} height={icon.h} style={{ width: icon.w, height: icon.h, objectFit: 'contain' }} />;
}

// 채널 한 줄의 보조 정보: {플랫폼} 또는 {플랫폼} / {소속} (정의서 5.8)
export function platformLine(channel: Pick<BoardChannel, 'platform' | 'affiliation'>) {
  return channel.affiliation ? `${PLATFORM_ICON[channel.platform].name} / ${channel.affiliation}` : PLATFORM_ICON[channel.platform].name;
}

function niceMax(value: number): number {
  if (value <= 0) return 1;
  const step = 10 ** Math.floor(Math.log10(value));
  for (const m of [1, 2, 2.5, 4, 5, 8, 10]) if (m * step >= value) return m * step;
  return 10 * step;
}
const short = (n: number) => n >= 10000 ? `${Math.round(n / 1000)}k` : n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(Math.round(n));

export interface ComboItem { highlight?: boolean; key: string; bar: number | null; line?: number | null; tip: string; label?: ReactNode }

// 막대(양) + 선(개수) 그래프. 대시보드 표 대신 쓴다(정의서 7.1 공통).
export function ComboChart({ overview = false, items, height = 220, barColor = 'var(--ab-bar)', lineColor = 'var(--ab-accent)', maxBarWidth = 44, lineMax, minColWidth }: { overview?: boolean; items: ComboItem[]; height?: number; barColor?: string; lineColor?: string; maxBarWidth?: number; lineMax?: number; minColWidth?: number }) {
  const [cursor, setCursor] = useState<number | null>(null);
  const active = cursor === null ? undefined : items[cursor];
  const visible = Boolean(active);
  useEffect(() => {
    if (!visible) return;
    const dismiss = (e: KeyboardEvent) => { if (e.key === 'Escape') setCursor(null); };
    window.addEventListener('keydown', dismiss);
    return () => window.removeEventListener('keydown', dismiss);
  }, [visible]);
  const axis = (v: number) => overview && v >= 10000 ? num(v / 10000) + '만' : short(v);
  const max = niceMax(Math.max(0, ...items.map((item) => item.bar ?? 0), ...(lineMax === undefined ? items.map((item) => item.line ?? 0) : [])));
  const lMax = lineMax === undefined ? max : niceMax(lineMax);
  const n = items.length || 1;
  const pts = items.map((item, i) => item.line == null ? null : { x: (i + 0.5) / n * 100, y: Math.min(100, item.line / lMax * (overview ? 100 : 92)) });
  const segments: string[][] = [];
  let current: string[] = [];
  pts.forEach((p) => { if (p) current.push(`${(p.x * n).toFixed(2)},${(100 - p.y).toFixed(2)}`); else if (current.length) { segments.push(current); current = []; } });
  if (current.length) segments.push(current);
  const chart = <div className="ab-chart-wrap"
    onPointerLeave={overview ? event => { if (event.pointerType === 'mouse') setCursor(null); } : undefined}
    onBlur={overview ? () => setCursor(null) : undefined}
    onKeyDown={overview ? event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const right = event.key === 'ArrowRight';
      event.preventDefault();
      const wrap = event.currentTarget;
      const bars = wrap.querySelectorAll<HTMLElement>('.ab-bars > span');
      if (!bars.length) return;
      const next = Math.max(0, Math.min(bars.length - 1, (cursor ?? (right ? -1 : bars.length)) + (right ? 1 : -1)));
      setCursor(next);
      const bar = bars[next].getBoundingClientRect();
      const bounds = wrap.getBoundingClientRect();
      // 첫 칸부터 축 너비만큼 이동하고 이후에는 선택한 막대를 화면 안에 유지한다.
      wrap.scrollLeft += bar.left - bounds.left - Math.min(32, wrap.clientWidth / 4);
    } : undefined} role="region" aria-label="차트 · 좌우로 이동하거나 아래 수치 목록을 열어 보세요" tabIndex={0}>
    <div className="ab-chart" style={{ minWidth: minColWidth ? 52 + items.length * minColWidth : undefined }}>
      <div className="ab-axis" style={{ height }} aria-hidden="true"><span style={{ top: 0 }}>{axis(max)}</span><span style={{ top: '50%' }}>{axis(max / 2)}</span><span style={{ top: '100%' }}>0</span></div>
      <div className="ab-plot" style={{ height }}>
        <i className="ab-grid" style={{ top: 0 }} /><i className="ab-grid" style={{ top: '50%' }} />
        {overview && <><i className="ab-grid" style={{ top: '25%' }} /><i className="ab-grid" style={{ top: '75%' }} /></>}
        <div className="ab-bars">{items.map((item, i) => <span key={item.key} title={overview ? undefined : item.tip}
          className={overview && cursor === i ? 'is-current' : undefined}
          data-peak={item.highlight || undefined}
          onPointerEnter={overview ? () => setCursor(i) : undefined}
          onPointerDown={overview ? event => { event.currentTarget.closest<HTMLElement>('.ab-chart-wrap')?.focus({ preventScroll: true }); setCursor(i); } : undefined}><i style={{ height: `${item.bar == null ? 0 : Math.max(item.bar ? 1 : 0, item.bar / max * 100)}%`, maxWidth: maxBarWidth, background: barColor }} /></span>)}</div>
        {segments.length > 0 && <svg className="ab-line" viewBox={`0 0 ${n * 100} 100`} preserveAspectRatio="none" aria-hidden="true">{segments.map((segment, index) => <polyline key={index} points={segment.join(' ')} fill="none" stroke={lineColor} strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)}</svg>}
        {items.length <= 12 && pts.map((p, i) => p && <span key={items[i].key} className="ab-dot" style={{ left: `${p.x}%`, bottom: `${p.y}%`, borderColor: lineColor }} title={items[i].tip} />)}
      </div>
      <span />
      <div className="ab-xlabels">{items.map((item) => <div key={item.key}>{item.label}</div>)}</div>
    </div>
  </div>;
  return <>
    {overview ? <div className="ab-trend-chart">
      <p className="ab-scroll-hint">차트를 좌우로 밀어 다른 구간을 확인하세요.</p>
      {chart}
      {active && <div className="ab-tip" role="status">{active.tip}</div>}
    </div> : chart}
    <details className="ab-values"><summary>차트 수치 보기</summary>
      <ul>{items.map(item => <li key={item.key}>{item.tip}</li>)}</ul>
    </details></>;
}

// 요약 카드 안의 작은 선 그래프. 값이 없는 칸은 건너뛴다.
export function Sparkline({ overview = false, values, height = 36 }: { overview?: boolean; values: Array<number | null>; height?: number }) {
  const id = useId();
  const known = values.map((v, i) => [i, v] as const).filter((p): p is readonly [number, number] => p[1] !== null);
  if (!known.length) return null;
  const max = Math.max(1, ...known.map(([, value]) => value));
  const n = Math.max(1, overview ? known[known.length - 1][0] : values.length - 1);
  const segments: string[][] = [];
  known.forEach(([i, value], j) => {
    if (!j || known[j - 1][0] !== i - 1) segments.push([]);
    segments[segments.length - 1].push(`${i / n * 100},${100 - value / max * 88}`);
  });
  if (overview) {
    if (!segments.some(points => points.length > 1)) return null;
    const last = known[known.length - 1][1];
    return <svg className="ab-spark" viewBox="-4 -4 108 108" preserveAspectRatio="none" style={{ height }} aria-hidden="true">
      <defs><linearGradient id={id} x2="0" y2="1">
        <stop stopColor="currentColor" stopOpacity=".25" /><stop offset="1" stopColor="currentColor" stopOpacity="0" />
      </linearGradient></defs>
      {segments.map((points, i) => <g key={i}>
        <polygon points={`${points[0].split(',')[0]},100 ${points.join(' ')} ${points[points.length - 1].split(',')[0]},100`} fill={`url(#${id})`} />
        <polyline points={points.join(' ')} fill="none" stroke="currentColor" strokeWidth={1.8} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </g>)}
      <ellipse cx="100" cy={100 - last / max * 88} rx="3" ry="9" fill="currentColor" />
    </svg>;
  }
  return <svg className="ab-spark" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ height }} aria-hidden="true">
    {segments.map((points, i) => <polyline key={i} points={(points.length === 1 ? [...points, ...points] : points).join(' ')}
      fill="none" stroke="var(--ab-bar)" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />)}
  </svg>;
}

// 100% 누적 막대: 전체 중 각 항목의 몫을 한 줄로 보여 준다.
const SHARE_COLORS = ['#2563EB', '#5B8DEF', '#8FB1F2', '#BCD0F7', '#DBE7FB'];
export function ShareBar({ items, other, overview = false }: { overview?: boolean; items: Array<{ key: string; label: string; value: number; href?: string }>; other: number }) {
  const total = items.reduce((sum, item) => sum + item.value, 0) + other;
  if (!total) return null;
  const color = (i: number) => {
    const fallback = SHARE_COLORS[i % SHARE_COLORS.length];
    return overview ? `var(--ab-share-${i}, ${fallback})` : fallback;
  };
  const pct = (v: number) => Math.round(v / total * 1000) / 10;
  return <div className="ab-share">
    <div className="ab-share-bar" role="img" aria-label={items.map((item) => `${item.label} ${pct(item.value)}%`).join(', ')}>
      {items.map((item, i) => <span key={item.key} style={{ width: `${item.value / total * 100}%`, background: color(i) }} title={`${item.label} ${pct(item.value)}%`} />)}
      {other > 0 && <span style={{ width: `${other / total * 100}%`, background: 'var(--ab-seg)' }} title={`기타 ${pct(other)}%`} />}
    </div>
    <ul className="ab-share-legend">
      {items.map((item, i) => <li key={item.key}><i style={{ background: color(i) }} />{item.label}<b>{pct(item.value)}%</b></li>)}
      {other > 0 && <li><i style={{ background: 'var(--ab-seg)' }} />기타<b>{pct(other)}%</b></li>}
    </ul>
  </div>;
}

export function HBars({ rows }: { rows: Array<{ key: string; name: ReactNode; value: number; text: string; color?: string }> }) {
  const max = Math.max(1, ...rows.map((row) => row.value));
  return <ol className="ab-hbars">{rows.map((row) => <li key={row.key}>{row.name}<span className="ab-track" aria-hidden="true"><i style={{ width: `${row.value / max * 100}%`, background: row.color }} /></span><span>{row.text}</span></li>)}</ol>;
}

export function ChannelRows({ channels, onNavigate, showWatch = true, startRank = 1, scaleMax }: { channels: BoardChannel[]; onNavigate: (path: string) => void; showWatch?: boolean; startRank?: number; scaleMax?: number }) {
  const top = scaleMax || Math.max(1, ...channels.map((channel) => channel.viewers));
  return <ol className="ab-list">{channels.map((channel, index) => {
    const path = activityStreamerPath(channel.channelKey);
    return <li key={channel.channelKey} className="ab-row">
      <span className="ab-rank">{index + startRank}</span>
      {channel.imageUrl ? <img className="ab-avatar" src={channel.imageUrl} alt="" loading="lazy" referrerPolicy="no-referrer" /> : <span className="ab-avatar" aria-hidden="true" />}
      <a className="ab-name" href={path} onClick={(e) => { e.preventDefault(); onNavigate(path); }}><b>{channel.name}</b><span className="ab-plat"><PlatformIcon platform={channel.platform} />{platformLine(channel)}</span></a>
      {channel.isGame ? <a className="ab-game" href={gamePath(channel.category)} onClick={(e) => { e.preventDefault(); onNavigate(gamePath(channel.category)); }}>{channel.category}</a> : <span className="ab-game">{channel.category}</span>}
      <span className="ab-viewbar"><span className="ab-track" aria-hidden="true"><i style={{ width: `${channel.viewers / top * 100}%` }} /></span><strong>{people(channel.viewers)}</strong></span>
      {showWatch && channel.liveUrl ? <a className="ab-watch" href={channel.liveUrl} target="_blank" rel="noopener noreferrer">방송 보기</a> : <span />}
    </li>;
  })}</ol>;
}

export function Lede({ text }: { text: string | null }) {
  if (!text) return null;
  // 숫자와 「이름」만 굵게 한다(정의서 6.7).
  const parts = text.split(/(「[^」]+」|#[^\s,.]+|[\d,.]+(?:%|명|개|배|시)?)/g);
  return <p className="ab-lede">{parts.map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)}</p>;
}

export function Move({ value }: { value: number | null }) {
  if (value === null) return <em className="ab-move">신규</em>;
  if (value === 0) return <em className="ab-move">–</em>;
  return <em className={`ab-move ${value > 0 ? 'up' : 'down'}`}>{value > 0 ? `▲${value}` : `▼${-value}`}</em>;
}

export function linkProps(path: string, onNavigate: (path: string) => void) {
  return { href: path, onClick: (e: MouseEvent) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); onNavigate(path); } };
}
