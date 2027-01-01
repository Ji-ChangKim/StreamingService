import { Activity, ArrowRight, Play } from 'lucide-react';
import { roomiestGame, type AnalyticsBoard, type BoardChannel, type BoardGame, type BoardTag } from '../../../../../shared/analyticsBoard';
import { activityStreamerPath } from '../../../../../shared/activitySeo';
import { gamePath, Lede, linkProps, Move, num, people, platformLine, tagPath } from './boardParts';

type Navigation = { onNavigate: (path: string) => void };

function Meter({ value, max }: { value: number; max: number }) {
  return <div className="meter" aria-hidden><i style={{ width: `${100 * value / Math.max(1, max)}%` }} /></div>;
}

function Audience({ value }: { value: number }) {
  return <><b>{num(value)}</b>명</>;
}

// The ranking uses the displayed games as its denominator, unlike the overall KPI.
export function PopularGames({ games, onNavigate, onShowGames }: Navigation & {
  games: BoardGame[]; onShowGames: () => void;
}) {
  const total = games.reduce((sum, g) => sum + g.viewers, 0);
  return <aside className="ranks">
    <h2>지금 인기 게임</h2>
    <p>상위 {games.length}개 게임 내 시청자 비중</p>
    {games.slice(0, 5).map((g, i) => (
      <a key={g.name} className="ranking" {...linkProps(gamePath(g.name), onNavigate)}>
        <em>{i + 1}</em>
        <div><b>{num(Math.round(g.viewers * 1000 / Math.max(1, total)) / 10)}%</b>{g.name}
          <Meter value={g.viewers} max={total} />
        </div>
      </a>
    ))}
    <button className="show-games" type="button" onClick={onShowGames}>게임 순위 전체 보기 <ArrowRight size={16} /></button>
  </aside>;
}

export function BoardBrief({ data, onNavigate }: Navigation & { data: AnalyticsBoard }) {
  const game = roomiestGame(data.games.now);
  if (!game && !data.rising.length && !data.nonGame.length && !data.summary) return null;
  return <section aria-labelledby="ab-brief">
    <div className="hd"><h2 id="ab-brief"><Activity aria-hidden />지금 판도</h2></div>
    <div className="briefgrid">
      {game && <div className="feature">
        <div className="caption">방송당 평균 시청자 <span>경쟁 여유</span></div>
        <a {...linkProps(gamePath(game.name), onNavigate)}><strong>{game.name}<ArrowRight size={17} /></strong></a>
        <div className="avg"><Audience value={Math.round(game.viewers / game.broadcasts)} /></div>
        <p>방송 {num(game.broadcasts)}개에 총 {people(game.viewers)}</p>
      </div>}
      {data.rising.length > 0 && <div className="rising">
        <h3>급상승 게임</h3><p>최근 7일 · 직전 7일 대비</p>
        {data.rising.slice(0, 3).map((g, i) => (
          <a key={g.name} className="mini" {...linkProps(gamePath(g.name), onNavigate)}>
            <span className="pos">{i + 1}</span><span>{g.name}</span><b>↑ {num(g.growth)}%</b>
          </a>
        ))}
      </div>}
      {data.nonGame.length > 0 && <div>
        <h3>게임 외 콘텐츠</h3><p>현재 시청자 수 기준</p>
        {data.nonGame.slice(0, 3).map((g, i) => (
          <div className="mini" key={g.name}><span className="pos">{i + 1}</span><span>{g.name}</span><b>{people(g.viewers)}</b></div>
        ))}
      </div>}
    </div>
    {data.summary && <details><summary>지금 판도 요약 보기</summary><Lede text={data.summary} /></details>}
  </section>;
}

export function GameRows({ games, period, onNavigate }: Navigation & {
  games: BoardGame[]; period: 'now' | 'today' | 'd7';
}) {
  const max = Math.max(0, ...games.map(g => g.viewers));
  return <div className="gtable">
    <div className="grow cols"><span>순위</span><span>게임</span><span>시청자 ↓</span><span>방송 수</span><span>방송당 평균</span><span>경쟁도</span></div>
    {games.map((g, i) => (
      <a key={g.name} className="grow" {...linkProps(gamePath(g.name), onNavigate)}>
        <span className="pos">{i + 1}</span>
        <div className="gname">{g.name} {period !== 'today' && g.rankChange !== 0 && <Move value={g.rankChange} />}</div>
        <div className="aud"><Audience value={g.viewers} /><Meter value={g.viewers} max={max} /></div>
        <div className="game-metrics">
          <div className="broadcast">방송 {num(g.broadcasts)}개</div>
          <div className="avgrow">{g.perBroadcast != null && <><span>방송당 </span>{people(g.perBroadcast)}</>}</div>
        </div>
        <div className="grade"><span className={g.competition === '경쟁 없음' ? undefined : 'g' + g.competition}>
          {g.competition === '경쟁 없음' ? '비교 제외' : g.competition}
        </span></div>
      </a>
    ))}
  </div>;
}

export function TagRows({ tags, onNavigate }: Navigation & { tags: BoardTag[] }) {
  const most = tags.reduce((a, b) => a.broadcasts >= b.broadcasts ? a : b);
  return <>
    <div className="tagtop">
      <a {...linkProps(tagPath(tags[0].tag), onNavigate)}>시청자 1위 <strong>#{tags[0].tag}</strong> <b>{people(tags[0].viewers)}</b></a>
      <a {...linkProps(tagPath(most.tag), onNavigate)}>방송 수 1위 <strong>#{most.tag}</strong> <b>{num(most.broadcasts)}개</b></a>
    </div>
    <div className="taglist" style={{ gridTemplateRows: `repeat(${Math.ceil(tags.length / 2)},auto)` }}>
      {tags.map((g, i) => (
        <a key={g.tag} className="tagrow" {...linkProps(tagPath(g.tag), onNavigate)}>
          <span className="pos">{i + 1}</span><div className="tname">#{g.tag}</div><span>방송 {num(g.broadcasts)}개</span>
          <div className="aud"><Audience value={g.viewers} /></div><Meter value={g.viewers} max={tags[0].viewers} />
        </a>
      ))}
    </div>
  </>;
}

export function StreamerRows({ channels, onNavigate }: Navigation & { channels: BoardChannel[] }) {
  function row(c: BoardChannel, i: number) {
    const avatar = c.imageUrl ? <img referrerPolicy="no-referrer" src={c.imageUrl} alt="" /> : <span className="no-avatar" aria-hidden />;
    return <div className={i < 3 ? 'leader' : 'srow'} key={c.channelKey}>
      {i < 3 ? <div className="portrait">{avatar}<b>{i + 1}</b></div> : <><span className="pos">{i + 1}</span>{avatar}</>}
      <div className="who">
        <a {...linkProps(activityStreamerPath(c.channelKey), onNavigate)}><strong>{c.name}</strong></a>
        <span>{platformLine(c)} · {c.isGame ? <a {...linkProps(gamePath(c.category), onNavigate)}>{c.category}</a> : c.category}</span>
      </div>
      <div className="watchnum"><Audience value={c.viewers} /></div>
      {c.liveUrl && <a className="watch" href={c.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={c.name + ' 방송 보기'}>
        <Play size={14} fill="currentColor" aria-hidden />방송 보기
      </a>}
    </div>;
  }
  return <>
    <div className="streamtop">{channels.slice(0, 3).map(row)}</div>
    <div className="slist">{channels.slice(3).map((c, i) => row(c, i + 3))}</div>
  </>;
}
