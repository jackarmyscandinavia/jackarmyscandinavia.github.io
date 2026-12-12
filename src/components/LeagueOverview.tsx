import cn from 'classnames';

import LeagueTable from '@/components/LeagueTable';
import { DiscordButton } from '@/components/SocialButtons';
import { formatMatchDay, formatMatchTime } from '@/lib/date';
import { getLeagueData, type NextMatch, type Result } from '@/lib/football';

import style from './LeagueOverview.module.scss';

const outcomes = { win: 'Seier', draw: 'Uavgjort', loss: 'Tap' };

function NextMatchBox({ match }: { match: NextMatch }) {
  return (
    <section className={style.next}>
      <h2 className={style.label}>{match.started ? 'Spilles nå' : 'Neste seriekamp'}</h2>
      <p className={style.teams}>
        {match.home} – {match.away}
      </p>
      <p className={style.when}>
        <time dateTime={match.kickOff}>
          {formatMatchDay(match.kickOff)}
          {match.timeConfirmed && ` kl. ${formatMatchTime(match.kickOff)}`}
        </time>
        {!match.timeConfirmed && ' (tidspunkt ikke klart)'}
        {` · ${match.isHome ? 'Hjemme' : 'Borte'}`}
      </p>
      <DiscordButton className={style.chat} label="Kampchat på Discord" />
    </section>
  );
}

/** Takes the next match's place between seasons, or when there is no match data. */
function ChatBox() {
  return (
    <section className={style.next}>
      <h2 className={style.label}>Kampchat</h2>
      <p className={style.teams}>Diskuter Swansea med oss</p>
      <DiscordButton className={style.chat} />
    </section>
  );
}

function LastResultBox({ result }: { result: Result }) {
  return (
    <section className={style.last}>
      <h2 className={style.label}>Siste seriekamp</h2>
      <p className={style.result}>
        {result.home} <strong>{`${result.homeGoals}–${result.awayGoals}`}</strong> {result.away}
      </p>
      <p className={style.when}>
        <span className={cn(style.outcome, style[result.outcome])}>{outcomes[result.outcome]}</span>
        <time dateTime={result.kickOff}>{formatMatchDay(result.kickOff)}</time>
      </p>
    </section>
  );
}

/** Swansea's next match, last result and place in the table. Without match data, only the way to the chat is shown. */
export default async function LeagueOverview({ className }: { className?: string }) {
  const data = await getLeagueData();
  const { nextMatch, lastResult } = data ?? {};
  return (
    <div className={cn(className, style.overview)}>
      <div className={style.matches}>
        {nextMatch ? <NextMatchBox match={nextMatch} /> : <ChatBox />}
        {lastResult && <LastResultBox result={lastResult} />}
      </div>
      {data && (
        <section>
          <h2 className={style.label}>{data.competition}</h2>
          <LeagueTable rows={data.table} caption={`Tabellen i ${data.competition}`} />
          {/* The exact wording football-data.org's terms ask for (7.1). */}
          <p className={style.source} lang="en">
            Football data provided by the <a href="https://www.football-data.org/">Football-Data.org API</a>
          </p>
        </section>
      )}
    </div>
  );
}
