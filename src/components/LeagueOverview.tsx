import cn from 'classnames';

import LeagueTable from '@/components/LeagueTable';
import { DiscordButton } from '@/components/SocialButtons';
import { clubDetails } from '@/lib/clubDetails';
import { formatMatchDay, formatMatchTime } from '@/lib/date';
import { getLeagueData, type NextMatch, type Result } from '@/lib/football';

import style from './LeagueOverview.module.scss';

const outcomes = { win: 'Seier', draw: 'Uavgjort', loss: 'Tap' };
/** The same letters as the columns in the table: vunnet, uavgjort, tapt. */
const outcomeLetters = { win: 'V', draw: 'U', loss: 'T' };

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
      <DiscordButton className={style.chat} label="Kampchat på Discord" href={clubDetails.matchChatLink} />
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
        {result.home} <strong>{result.score}</strong> {result.away}
        {result.halfTimeScore && (
          <span className={style.halfTime}>
            {' '}
            <span className="visually-hidden">Pause: </span>({result.halfTimeScore})
          </span>
        )}
      </p>
      <p className={style.when}>
        <span className={cn(style.outcome, style[result.outcome])}>{outcomes[result.outcome]}</span>
        <time dateTime={result.kickOff}>{formatMatchDay(result.kickOff)}</time>
      </p>
    </section>
  );
}

function FormBox({ results }: { results: Result[] }) {
  return (
    <section className={style.form}>
      <h2 className={style.label}>Form</h2>
      <ol className={style.formList}>
        {results.map((result) => {
          const description = `${outcomes[result.outcome]}: ${result.home} ${result.score} ${result.away}`;
          return (
            <li key={result.kickOff} className={style[result.outcome]} title={description}>
              <span aria-hidden="true">{outcomeLetters[result.outcome]}</span>
              <span className="visually-hidden">{description}</span>
            </li>
          );
        })}
      </ol>
      <span className={style.formNote}>Siste kamp til høyre</span>
    </section>
  );
}

/** Swansea's next match, last result, recent form and place in the table. Without match data, only the way to the chat is shown. */
export default async function LeagueOverview({ className }: { className?: string }) {
  const data = await getLeagueData();
  const { nextMatch, form = [] } = data ?? {};
  const lastResult = form.at(-1);
  return (
    <div className={cn(className, style.overview)}>
      <div className={style.matches}>
        {nextMatch ? <NextMatchBox match={nextMatch} /> : <ChatBox />}
        {lastResult && <LastResultBox result={lastResult} />}
        {form.length > 1 && <FormBox results={form} />}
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
