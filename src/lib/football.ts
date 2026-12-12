/**
 * Swansea's league matches and the league table, from football-data.org (v4).
 * The free plan covers the Championship but not the cups, and its scores are somewhat delayed.
 */
const API_URL = 'https://api.football-data.org/v4';
/** The Championship. Change this if Swansea move to another division. */
const COMPETITION = 'ELC';
const TEAM_NAME = /swansea/i;

export type Zone = 'promotion' | 'playoff' | 'relegation';

/**
 * What each place in the Championship leads to. The API does not say, so check this if the rules or the division
 * change: the play-offs grew from four teams (3rd-6th) to six (3rd-8th) in 2026-27.
 */
const ZONES: { zone: Zone; from: number; to: number }[] = [
  { zone: 'promotion', from: 1, to: 2 },
  { zone: 'playoff', from: 3, to: 8 },
  { zone: 'relegation', from: 22, to: 24 },
];

/** How many results to show as recent form. */
const FORM_LENGTH = 5;

/** Seconds between updates. The free plan allows 10 requests a minute; each update makes two. */
const REVALIDATE = 15 * 60;
/** A match that started longer ago than this is over, even if the delayed data does not say so yet. */
const MATCH_DURATION = 2.5 * 60 * 60 * 1000;

type ApiTeam = { id: number | null; name: string | null; shortName: string | null };

type ApiScore = { home: number | null; away: number | null };

type ApiMatch = {
  utcDate: string;
  /** Matches stay SCHEDULED until they start, whether or not the kick-off time is set: see hasKickOffTime. */
  status: string;
  competition: { code: string };
  homeTeam: ApiTeam;
  awayTeam: ApiTeam;
  score: { fullTime: ApiScore; halfTime?: ApiScore };
};

type ApiStandings = {
  competition: { name: string };
  standings: {
    type: string;
    table: {
      position: number;
      team: ApiTeam;
      playedGames: number;
      won: number;
      draw: number;
      lost: number;
      goalDifference: number;
      points: number;
    }[];
  }[];
};

export type Match = {
  home: string;
  away: string;
  isHome: boolean;
  /** ISO time in UTC. */
  kickOff: string;
};

export type NextMatch = Match & { timeConfirmed: boolean; started: boolean };

export type Result = Match & {
  /** Home goals first, e.g. "1–2". */
  score: string;
  halfTimeScore?: string;
  outcome: 'win' | 'draw' | 'loss';
};

export type TableRow = {
  position: number;
  zone?: Zone;
  team: string;
  isSwansea: boolean;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalDifference: number;
  points: number;
};

export type LeagueData = {
  competition: string;
  nextMatch?: NextMatch;
  /** The last few results, oldest first. */
  form: Result[];
  table: TableRow[];
};

async function get<T>(path: string, token: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'X-Auth-Token': token },
    next: { revalidate: REVALIDATE },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    throw new Error(`${path}: ${response.status} ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}

const teamName = (team: ApiTeam) => team.shortName ?? team.name ?? 'Ikke klart';

function toMatch(match: ApiMatch, teamId: number): Match {
  return {
    home: teamName(match.homeTeam),
    away: teamName(match.awayTeam),
    isHome: match.homeTeam.id === teamId,
    kickOff: match.utcDate,
  };
}

/**
 * Matches without a kick-off time are listed at 12:00 UTC. Some really do start then, so trust the time in the last
 * week before the match, when it is always set.
 */
function hasKickOffTime({ status, utcDate }: ApiMatch, now: number): boolean {
  const isPlaceholder = status === 'SCHEDULED' && utcDate.endsWith('T12:00:00Z');
  return !isPlaceholder || Date.parse(utcDate) - now < 7 * 24 * 60 * 60 * 1000;
}

function findNextMatch(matches: ApiMatch[], teamId: number, now: number): NextMatch | undefined {
  const match = matches.find(
    ({ status, utcDate }) =>
      ['SCHEDULED', 'TIMED', 'IN_PLAY', 'PAUSED'].includes(status) && Date.parse(utcDate) + MATCH_DURATION > now,
  );
  if (!match) return undefined;
  const timeConfirmed = hasKickOffTime(match, now);
  return {
    ...toMatch(match, teamId),
    timeConfirmed,
    started: timeConfirmed && Date.parse(match.utcDate) <= now,
  };
}

/** All finished matches, oldest first. */
function getResults(matches: ApiMatch[], teamId: number): Result[] {
  return matches.flatMap((match) => {
    const { fullTime, halfTime } = match.score;
    if (match.status !== 'FINISHED' || fullTime.home === null || fullTime.away === null) return [];
    const result = toMatch(match, teamId);
    const margin = result.isHome ? fullTime.home - fullTime.away : fullTime.away - fullTime.home;
    return {
      ...result,
      score: `${fullTime.home}–${fullTime.away}`,
      halfTimeScore:
        halfTime && halfTime.home !== null && halfTime.away !== null ? `${halfTime.home}–${halfTime.away}` : undefined,
      outcome: margin > 0 ? 'win' : margin < 0 ? 'loss' : 'draw',
    };
  });
}

/** Null without an API token, or when the data can't be fetched: the rest of the page works without it. */
export async function getLeagueData(): Promise<LeagueData | null> {
  const token = process.env.FOOTBALL_DATA_TOKEN;
  if (!token) return null;

  try {
    const { competition, standings } = await get<ApiStandings>(`/competitions/${COMPETITION}/standings`, token);
    const table = standings.find(({ type }) => type === 'TOTAL')?.table ?? [];
    const teamId = table.find(({ team }) => TEAM_NAME.test(team.name ?? ''))?.team.id;
    if (!teamId) throw new Error(`Swansea are not in the ${COMPETITION} table`);

    const { matches: allMatches } = await get<{ matches: ApiMatch[] }>(`/teams/${teamId}/matches`, token);
    const matches = allMatches
      .filter((match) => match.competition.code === COMPETITION)
      .sort((a, b) => Date.parse(a.utcDate) - Date.parse(b.utcDate));

    return {
      competition: competition.name,
      nextMatch: findNextMatch(matches, teamId, Date.now()),
      form: getResults(matches, teamId).slice(-FORM_LENGTH),
      table: table.map((row) => ({
        position: row.position,
        zone: ZONES.find(({ from, to }) => row.position >= from && row.position <= to)?.zone,
        team: teamName(row.team),
        isSwansea: row.team.id === teamId,
        played: row.playedGames,
        won: row.won,
        drawn: row.draw,
        lost: row.lost,
        goalDifference: row.goalDifference,
        points: row.points,
      })),
    };
  } catch (error) {
    console.error('Could not get match data from football-data.org:', error);
    return null;
  }
}
