/** "2023-03-26" -> "26.03.2023". Dates are checked to be yyyy-mm-dd when posts are read. */
export function formatDate(date: string): string {
  const [year, month, day] = date.split('-');
  return `${day}.${month}.${year}`;
}

// Norway, Sweden and Denmark share this time zone.
const timeZone = 'Europe/Oslo';
const matchDay = new Intl.DateTimeFormat('nb-NO', { weekday: 'long', day: 'numeric', month: 'long', timeZone });
const matchTime = new Intl.DateTimeFormat('nb-NO', { hour: '2-digit', minute: '2-digit', timeZone });

/** "2026-12-19T15:00:00Z" -> "Lørdag 19. desember" */
export function formatMatchDay(kickOff: string): string {
  const text = matchDay.format(new Date(kickOff));
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** "2026-12-19T15:00:00Z" -> "16:00", in Scandinavian time. */
export function formatMatchTime(kickOff: string): string {
  return matchTime.format(new Date(kickOff));
}
