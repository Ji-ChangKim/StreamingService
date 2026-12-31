import { applyPageSeo } from '../../../utils/applyPageSeo';
import { siteCanonical } from '../../../../../shared/siteSeo';
import { useEffect, useMemo, useState } from 'react';
import type { AnalyticsBoard, BoardPlatform } from '../../../../../shared/analyticsBoard';
import { activityStreamerPath } from '../../../../../shared/activitySeo';
import { StreamerSearch } from './StreamerSearch';
import { ChannelRows, ComboChart, Lede, Move, PlatformIcon, Seg, ShareBar, Sparkline, asOfLabel, needDays, subjectJosa, gamePath, linkProps, num, people, platformLine, tagPath, useHourlyData } from './boardParts';
import { Activity, ArrowUpRight, Gamepad2, Info, Radio, Search, TrendingUp } from 'lucide-react';
import './analyticsBoard.css';
import './boardOverview.css';

type TrendTab = 'today' | 'yesterday' | 'd7' | 'd30';
type GameTab = 'now' | 'today' | 'd7';
const COMPETITION_NOTE: Record<string, string> = { 여유: '여유', 보통: '보통', 혼잡: '혼잡', '경쟁 없음': '비교 제외' };

function readPlatform(path: string): BoardPlatform {
  if (path === '/analytics/chzzk') return 'CHZZK';
  if (path === '/analytics/soop') return 'SOOP';
  const value = new URLSearchParams(window.location.search).get('platform')?.toUpperCase();
  return value === 'CHZZK' || value === 'SOOP' ? value : 'ALL';
}

// 통계 첫 화면: 플랫폼 → 게임 → 채널 순서로 지금 판도를 보여 준다(정의서 7.2).
export function AnalyticsBoardPage({ path, onNavigate }: { path: string; onNavigate: (path: string) => void }) {
  const platform = readPlatform(path);
  const [trendTab, setTrendTab] = useState<TrendTab>('today');
  const [gameTab, setGameTab] = useState<GameTab>('now');
  const [channelTab, setChannelTab] = useState<'all' | 'vtuber'>('all');
  const { data, error, loading, missing, reload } = useHourlyData<AnalyticsBoard>(`/api/analytics/board?platform=${platform}`);
  const samples = data?.samples || [];
  const hasChzzk = samples.some(s => s.platform === 'CHZZK') || Boolean(data?.platforms.length);
  const scope = samples.map(s => s.platform === 'CHZZK' ? '치지직' : 'SOOP').join(' · ');
  const search = window.location.search;
  useEffect(() => {
    const extra = [...new URLSearchParams(search).keys()].some(k => !['lang', 'gclid', 'fbclid'].includes(k) && !k.startsWith('utm_'));
    const title = platform === 'ALL' ? '방송 통계' : platform === 'CHZZK' ? '치지직 방송 통계' : 'SOOP 방송 통계';
    applyPageSeo({
      title: title + ' · 실시간 시청자와 인기 게임 순위 | VDébut',
      canonical: siteCanonical(path), image: 'https://vdebut.live/og-image.png',
      description: data?.summary || '수집한 방송의 시청자 추이와 인기 게임, 채널 순위를 확인하세요.',
      robots: window.location.hostname !== 'vdebut.live' || extra || !data?.asOf ? 'noindex,follow' : 'index,follow',
    });
  }, [path, search, platform, data]);

  const choosePlatform = (next: BoardPlatform) => {
    setShowAllChannels(false);
    onNavigate(next === 'ALL' ? '/analytics' : `/analytics/${next === 'CHZZK' ? 'chzzk' : 'soop'}`);
  };

  const trend = data?.trend[trendTab] || [];
  const games = data?.games[gameTab] || [];
  const channels = useMemo(() => (data?.channels || []).filter((c) => channelTab === 'all' || c.isVtuber).slice(0, 20), [data, channelTab]);
  const gameMaxCount = Math.max(1, ...games.map((g) => g.broadcasts));
  const tagMaxCount = Math.max(1, ...(data?.tags || []).map((t) => t.broadcasts));
  const [showAllChannels, setShowAllChannels] = useState(false);
  const card = data?.platforms[0];
  const delta = card?.usualDelta;
  const [showBasis, setShowBasis] = useState(false);
  const coverage = data?.availability?.coverageDays ?? 0;
  const topGame = data?.games.now[0];
  const topChannel = data?.channels[0];
  // 점유율: 지금 수집된 방송 시청자 전체(게임+게임 외) 중 몫.
  const nowTotal = data?.nowViewers ?? [...(data?.games.now || []), ...(data?.nonGame || [])].reduce((sum, g) => sum + g.viewers, 0);
  const share = (v: number) => Math.round(v / Math.max(1, nowTotal) * 100);
  const gameShare = (v: number) => Math.round(v / Math.max(1, games.reduce((sum, g) => sum + g.viewers, 0)) * 100);
  const observedHours = trend.filter(point => point.chzzk !== null).length;
  const delayed = data?.asOf && Date.now() - Date.parse(data.asOf) >= 20 * 60000;
  // 각 섹션의 '그래서 무엇이냐'를 한 줄로.
  const trendInsight = (() => {
    const points = trend.filter((p) => p.chzzk !== null);
    if (!points.length) return '';
    const top = points.reduce((a, b) => ((b.chzzk || 0) > (a.chzzk || 0) ? b : a));
    const low = points.reduce((a, b) => ((b.chzzk || 0) < (a.chzzk || 0) ? b : a));
    if (trendTab === 'today' || trendTab === 'yesterday') {
      const ratio = (low.chzzk || 0) > 0 ? Math.round(((top.chzzk || 0) / (low.chzzk || 1)) * 10) / 10 : 0;
      const ratioText = ratio >= 1.2 ? ` · 최저 대비 ${ratio}배` : '';
      return <>{trendTab === 'today' ? '오늘은' : '어제는'} <strong>{top.label}</strong>에 가장 많이 봤어요. <strong>{people(top.chzzk)}</strong>{ratioText}</>;
    }
    return `${top.label}에 가장 많고 ${low.label}에 가장 적었어요 (하루 평균 ${people(top.chzzk)} · ${people(low.chzzk)})`;
  })();
  const relaxedOpportunity = useMemo(() => {
    const nowGames = data?.games.now || [];
    const relaxed = nowGames
      .filter((g) => g.competition === '여유' && g.broadcasts >= 2)
      .sort((a, b) => (b.viewers / Math.max(1, b.broadcasts)) - (a.viewers / Math.max(1, a.broadcasts)))[0];
    if (!relaxed) return null;
    const avgPerStream = Math.round(relaxed.viewers / Math.max(1, relaxed.broadcasts));
    return { name: relaxed.name, broadcasts: relaxed.broadcasts, avgPerStream, viewers: relaxed.viewers };
  }, [data]);
  const channelInsight = (() => {
    if (channels.length < 4) return '';
    const sum = channels.reduce((s, c) => s + c.viewers, 0);
    return `상위 3개 채널이 순위 안 시청자의 ${Math.round(channels.slice(0, 3).reduce((s, c) => s + c.viewers, 0) / Math.max(1, sum) * 100)}%를 모으고 있어요`;
  })();

  return <div className="ab ab-board">
    <div className="ab-main">
      <section className="ab-head" aria-label="제목과 조회 조건">
        <div className="ab-head-row">
          <div>
            <h1><Activity aria-hidden="true" />방송 통계</h1>
            <p className="ab-subtitle">10분 간격 · 한국 시간{data?.asOf ? ` · ${asOfLabel(data.asOf)}` : ''}</p>
          </div>
          <div className="ab-lookup"><StreamerSearch onNavigate={onNavigate} /><Search size={18} aria-hidden="true" /></div>
        </div>
        <div className="ab-controls">
          <div className="ab-filter" role="group" aria-label="플랫폼">
            {(['ALL', 'CHZZK', 'SOOP'] as const).map((p) => {
              const off = p !== 'ALL' && data?.availability ? !data.availability.platformReady[p] : false;
              return <button key={p} type="button" aria-pressed={platform === p} disabled={off && platform !== p} title={off ? `${p === 'CHZZK' ? '치지직' : 'SOOP'} 데이터를 준비하고 있어요. 데이터가 들어오면 선택할 수 있어요.` : undefined} onClick={() => choosePlatform(p)}>{p !== 'ALL' && <PlatformIcon platform={p} />}{p === 'ALL' ? '전체' : p === 'CHZZK' ? '치지직' : 'SOOP'}{off && <small className="ab-soon">준비 중</small>}</button>;
            })}
          </div>
          {samples.length > 0 && <div className="ab-scope">
            <span className="vd-sr-only">집계 대상 · {scope}</span>
            {samples.map(s => <div key={s.platform}>
              {s.platform === 'CHZZK' ? '치지직 인기 방송' : 'SOOP 등록 채널 방송'} {s.count}개
              {s.partial && ' · 일부 수집'}{s.observedAt && ` · ${new Date(s.observedAt).toLocaleTimeString('ko-KR', { timeZone: 'Asia/Seoul', hourCycle: 'h23', hour: '2-digit', minute: '2-digit' })}`}
            </div>)}
            {platform === 'ALL' && !data?.availability.platformReady.SOOP && <div>준비 중인 SOOP은 집계에서 제외해요.</div>}
            {hasChzzk && samples.length > 1 && <div>시청자 지표·추이·태그는 치지직 기준이에요. 게임과 채널 순위는 두 플랫폼을 함께 보여 줘요.</div>}
          </div>}
        </div>
      </section>

      {delayed && <p role="status" className="ab-note">수집이 지연돼 마지막 기록을 표시해요. 아래 ‘지금’과 ‘오늘’은 표시된 회차 기준이에요.</p>}
      {error && <div role="alert" className="ab-error">{data && '이전 집계가 표시 중이에요. '}{error} <button type="button" className="ab-more" onClick={() => void reload()}>다시 불러오기</button></div>}
      {loading && <div role="status" className={data ? 'vd-sr-only' : 'ab-empty'}>{data ? '새 집계를 확인하고 있어요' : '방송 통계를 불러오고 있어요'}</div>}
      {(missing || (data && !data.asOf)) && <div className="ab-empty" role="status">{platform !== 'ALL' && data?.availability.platformReady[platform] === false
        ? `${platform === 'SOOP' ? 'SOOP' : '치지직'} 통계를 준비하고 있어요. 전체에서 확인 가능한 방송을 살펴보세요.`
        : '선택한 범위에 표시할 집계가 없어요.'} <button type="button" className="ab-more" onClick={() => void reload()}>다시 확인</button></div>}

      {data?.asOf && <>
        {/* ① 한눈에: 지금 상태를 숫자 네 개로 */}
        <section className="ab-kpis-grid" aria-label="지금 한눈에">
          {card && <article className="ab-kpi ab-kpi-hero">
            <header><PlatformIcon platform={card.platform} />지금 시청자
              <button type="button" className="ab-info" aria-label="평소 집계 기준" aria-expanded={showBasis}
                onClick={() => setShowBasis(!showBasis)} onBlur={() => setShowBasis(false)}
                onKeyDown={event => { if (event.key === 'Escape') setShowBasis(false); }}>
                <Info size={16} aria-hidden="true" />
              </button>
            </header>
            {showBasis && <p className="ab-explain" role="status">치지직 인기 방송을 최대 100개까지 집계해요. 평소는 직전 4주 같은 요일·시각의 기록이 3회 이상일 때 계산한 중앙값이에요. {card.usualCount !== undefined && `기록 ${card.usualCount}/4회`}</p>}
            <div className="ab-kpi-value"><strong>{num(card.viewers)}</strong><span>명</span></div>
            <div className="ab-comparison">
              {delta == null ? <span>비교 기록 부족</span> : delta === 0 ? <span className="ab-chip">평소와 비슷해요</span> :
                <span className={delta > 0 ? 'ab-chip up' : 'ab-chip down'}>평소 대비 {delta > 0 ? '▲' : '▼'} {Math.abs(delta)}%</span>}
              <Sparkline overview height={32} values={data.trend.today.map(p => p.chzzk)} />
            </div>
          </article>}
          {card && <article className="ab-kpi">
            <header><TrendingUp size={18} aria-hidden="true" />오늘 최고 시청자</header>
            <div className="ab-kpi-value"><strong>{num(card.peakToday)}</strong><span>명</span></div>
            <p>치지직 · 오늘 0시부터</p>
          </article>}
          {card && <article className="ab-kpi">
            <header><Radio size={18} aria-hidden="true" />1,000명 이상 방송</header>
            <div className="ab-kpi-value"><strong>{num(card.bigCount)}</strong><span>개</span></div>
            <p>치지직 · 이번 집계 기준</p>
          </article>}
          {topGame && <article className="ab-kpi">
            <header><Gamepad2 size={18} aria-hidden="true" />지금 1위 게임</header>
            <a className="ab-kpi-value ab-kpi-name" title={topGame.name} {...linkProps(gamePath(topGame.name), onNavigate)}><strong>{topGame.name}</strong><ArrowUpRight size={16} aria-hidden="true" /></a>
            <p>시청자 비중 <b>{share(topGame.viewers)}%</b> · 방송 {num(topGame.broadcasts)}개</p>
          </article>}
          {!card && topChannel && <article className="ab-kpi">
            <header>지금 1위 채널</header>
            <a className="ab-kpi-value ab-kpi-name" {...linkProps(activityStreamerPath(topChannel.channelKey), onNavigate)}><strong>{topChannel.name}</strong></a>
            <p>{people(topChannel.viewers)} · {topChannel.category}</p>
          </article>}
          {!card && <article className="ab-kpi">
            <header>순위에 오른 방송 중 채널</header>
            <div className="ab-kpi-value"><strong>{num(data.channels.length)}</strong><span>개</span></div>
            <p>이번에 집계한 방송 기준</p>
          </article>}
        </section>
        {platform === 'SOOP' && data.games.now.length === 0 && <p className="ab-note">SOOP은 지금 방송 분류 정보를 받지 못하고 있어 게임 순위를 보여 드리지 못해요. 방송 중인 채널 순위는 아래에서 볼 수 있어요.</p>}

        {/* ② 흐름과 해석 (Z-패턴: 좌측 시계열 추이 + 우측 판도·기회 숫자 요약) */}
        <div className="ab-layout">
          {hasChzzk && <section className="ab-section ab-span-2" aria-labelledby="ab-trend">
            <div className="ab-section-head">
              <h2 id="ab-trend">치지직 시청자 추이</h2>
              <Seg label="기간" value={trendTab} onChange={setTrendTab} options={[['today', '오늘'], ['yesterday', '어제', needDays(coverage, 1)], ['d7', '7일', needDays(coverage, 7)], ['d30', '30일', needDays(coverage, 30)]]} />
            </div>
            {trendInsight && <p className="ab-insight">{trendInsight}</p>}
            <div className="ab-legend"><span><i style={{ width: 10, height: 10, background: 'var(--ab-column)', borderRadius: 2 }} />치지직 시청자{trendTab === 'd7' || trendTab === 'd30' ? ' (하루 평균)' : ''}</span>{trend.some((p) => p.usual !== null) && <span><i style={{ width: 14, height: 2, background: 'var(--ab-accent)' }} />평소</span>}</div>
            {observedHours > 0 && <ComboChart barColor="var(--ab-column)" overview key={trendTab} height={260} maxBarWidth={trendTab === 'd30' ? 18 : 24} items={trend.map((p, i) => ({ key: `${trendTab}-${i}`, bar: p.chzzk, line: p.usual, tip: `${p.label} ${p.chzzk === null ? '기록 없음' : people(p.chzzk)}${p.usual !== null ? ` · 평소 ${people(p.usual)}` : ''}`, label: trend.length <= 7 || (trend.length === 24 ? i % 6 === 0 || i === 23 : (trend.length - 1 - i) % 7 === 0) ? p.label : '' }))} />}
            <p className="ab-note">{observedHours ? `기록 ${observedHours}/${trend.length}${trend.length === 24 ? '시간' : '일'} · 정각 기록만 사용해요. 일부만 집계됐거나 기록이 없는 시간은 비워 두고 평균에서 빼요.` : '이 기간의 정각 기록이 없어요. 다른 기간을 선택해 주세요.'}</p>
          </section>}
          <section className="ab-section ab-brief" aria-labelledby="ab-brief">
            <div className="ab-section-head"><h2 id="ab-brief">지금 판도</h2></div>
            {topGame && <p className="ab-insight">{topGame.name}{subjectJosa(topGame.name)} 집계된 시청자의 {share(topGame.viewers)}%를 모으고 있어요</p>}
            {data.summary && <div className="ab-brief-text"><Lede text={data.summary} /></div>}
            <div className="ab-brief-grid">
              {relaxedOpportunity && <div className="ab-brief-block ab-opportunity-box">
                <h3>방송당 시청자가 많은 게임 <small>경쟁 여유</small></h3>
                <p className="ab-opportunity-line"><a {...linkProps(gamePath(relaxedOpportunity.name), onNavigate)}><strong>{relaxedOpportunity.name}</strong></a>은 방송 <b>{num(relaxedOpportunity.broadcasts)}개</b>만으로 방송당 평균 <b>{people(relaxedOpportunity.avgPerStream)}</b>이 보고 있어요.</p>
              </div>}
              {data.rising.length > 0 && <div className="ab-brief-block"><h3>급상승 게임 <small>지난 7일, 그 전 7일 대비</small></h3>
                <ol className="ab-mini-list">{data.rising.slice(0, 3).map((g) => <li key={g.name}><a {...linkProps(gamePath(g.name), onNavigate)}>{g.name}</a><b className="ab-up">▲ {g.growth}%</b></li>)}</ol></div>}
              {data.nonGame.length > 0 && <div className="ab-brief-block"><h3>게임 외 콘텐츠 <small>지금</small></h3>
                <ol className="ab-mini-list">{data.nonGame.slice(0, 3).map((g) => <li key={g.name}><span>{g.name}</span><b>{people(g.viewers)}</b></li>)}</ol></div>}
            </div>
          </section>
        </div>

        {/* ③ 어디에 몰리나: 게임 점유 + 방송 태그 2단 비교 (Z-패턴 하단) */}
        <div className={data.tags.length > 0 && (data.games.now.length > 0 || data.games.d7.length > 0) ? 'ab-pair' : ''}>
          {(data.games.now.length > 0 || data.games.d7.length > 0) && <section className="ab-section" aria-labelledby="ab-games">
            <div className="ab-section-head">
              <h2 id="ab-games">인기 게임 순위</h2>
              <Seg label="기간" value={gameTab} onChange={setGameTab} options={[['now', '지금'], ['today', '오늘'], ['d7', '7일', needDays(coverage, 7)]]} />
            </div>
            {games[0] && <p className="ab-insight">「{games[0].name}」{gameTab === 'now' ? '이 지금' : gameTab === 'today' ? '이 오늘' : '이 최근 7일'} 표시된 상위 {games.length}개 게임 시청자의 {gameShare(games[0].viewers)}%를 모으고 있어요</p>}
            {games.length > 0 && <ShareBar overview items={games.slice(0, 5).map((g) => ({ key: g.name, label: g.name, value: g.viewers }))} other={games.slice(5).reduce((sum, g) => sum + g.viewers, 0)} />}
            <div className="ab-legend"><span><i style={{ width: 10, height: 10, background: 'var(--ab-column)', borderRadius: 2 }} />시청자{gameTab === 'now' ? '' : ' (시간당 평균)'}</span><span><i style={{ width: 14, height: 2, background: 'var(--ab-accent)' }} />방송 수</span></div>
            {games.length ? <ComboChart barColor="var(--ab-column)" height={170} lineMax={gameMaxCount} minColWidth={92} items={games.map((g, i) => ({ key: g.name, bar: g.viewers, line: g.broadcasts, tip: `${g.name} · ${people(g.viewers)} · 방송 ${num(g.broadcasts)}개`, label: <a className="ab-col-label" {...linkProps(gamePath(g.name), onNavigate)}><b>{i + 1}. {g.name}</b><small>방송 {num(g.broadcasts)}개</small><em className={`ab-comp ab-comp-${g.competition === '경쟁 없음' ? 'none' : g.competition}`}>{COMPETITION_NOTE[g.competition]}</em>{gameTab !== 'today' && <Move value={g.rankChange} />}</a> }))} /> : <p className="ab-note">이 기간에 집계된 게임이 없어요.</p>}
            <p className="ab-note">여유·보통·혼잡은 게임별 방송당 시청자 수를 비교한 결과예요. 방송이 2개 미만이면 비교에서 제외해요. 방송할 게임을 고를 때 시청자 수와 방송 수를 함께 살펴보세요.</p>
          </section>}

          {data.tags.length > 0 && <section className="ab-section" aria-labelledby="ab-tags">
            <div className="ab-section-head">
              <h2 id="ab-tags">방송 태그 순위</h2>
              <span className="ab-note">치지직 방송 태그 · {asOfLabel(data.tagsAsOf || data.asOf)}</span>
            </div>
            <p className="ab-insight">#{data.tags[0].tag} 태그 방송에 {people(data.tags[0].viewers)}이 모여 있고, 표시된 태그 중 방송 수가 가장 많은 태그는 #{[...data.tags].sort((a, b) => b.broadcasts - a.broadcasts)[0].tag}예요</p>
            <div className="ab-legend"><span><i style={{ width: 10, height: 10, background: 'var(--ab-column)', borderRadius: 2 }} />태그 시청자</span><span><i style={{ width: 14, height: 2, background: 'var(--ab-accent)' }} />태그 방송 수</span></div>
            <ComboChart barColor="var(--ab-column)" height={170} lineMax={tagMaxCount} minColWidth={80} items={data.tags.map((t, i) => ({ key: t.tag, bar: t.viewers, line: t.broadcasts, tip: `#${t.tag} · ${people(t.viewers)} · 방송 ${t.broadcasts}개`, label: <a className="ab-col-label" {...linkProps(tagPath(t.tag), onNavigate)}><b>{i + 1}. #{t.tag}</b><small>방송 {t.broadcasts}개</small></a> }))} />
          </section>}
        </div>

        {/* ④ 누가 모으나: 채널 TOP */}
        {data.channels.length > 0 && <section className="ab-section" aria-labelledby="ab-channels">
          <div className="ab-section-head">
            <h2 id="ab-channels">실시간 채널 순위</h2>
            <Seg label="채널 범위" value={channelTab} onChange={next => { setChannelTab(next); setShowAllChannels(false); }} options={[['all', '전체'], ['vtuber', '버튜버만']]} />
          </div>
          <p className="ab-note" role="status">수집한 {data.channels.length}개 방송 중 {channelTab === 'all' ? '전체' : '공개 소개와 일치하는 채널'} {channels.length ? `상위 ${channels.length}개` : '0개'} · 버튜버만 보기에는 VDébut 공개 소개에 연결된 채널만 나와요.</p>
          {channelInsight && <p className="ab-insight">{channelInsight}</p>}
          {channels.length ? <>
            <ol className="ab-podium">{channels.slice(0, 3).map((c, i) => <li key={c.channelKey} className={`ab-podium-${i + 1}`}>
              <span className="ab-podium-rank">{i + 1}</span>
              {c.imageUrl ? <img className="ab-avatar ab-avatar-md" src={c.imageUrl} alt="" referrerPolicy="no-referrer" /> : <span className="ab-avatar ab-avatar-md" aria-hidden="true" />}
              <a className="ab-name" {...linkProps(activityStreamerPath(c.channelKey), onNavigate)}><b>{c.name}</b><span className="ab-plat"><PlatformIcon platform={c.platform} />{platformLine(c)}</span></a>
              <strong className="ab-podium-viewers">{people(c.viewers)}</strong>
              <span className="ab-note">{c.category}</span>
              {c.liveUrl && <a className="ab-watch" href={c.liveUrl} target="_blank" rel="noopener noreferrer">방송 보기</a>}
            </li>)}</ol>
            {channels.length > 3 && <ChannelRows channels={channels.slice(3, showAllChannels ? 20 : 10)} onNavigate={onNavigate} startRank={4} scaleMax={channels[0].viewers} />}
            {channels.length > 10 && !showAllChannels && <button type="button" className="ab-more" onClick={() => setShowAllChannels(true)}>{channels.length}위까지 보기</button>}
          </> : <p className="ab-note">수집된 방송 중 공개 소개와 연결된 채널이 없어요.</p>}
        </section>}

        {/* ⑤ 태그 섹션은 위 2단 비교 그리드에 통합됨 */}
      </>}

      <p className="ab-foot">숫자를 어떻게 셌는지 궁금하다면 <a {...linkProps('/analytics/method', onNavigate)}>집계 기준</a>을 확인하세요.</p>
    </div>
  </div>;
}
