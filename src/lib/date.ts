/** "2023-03-26" -> "26.03.2023". Dates are checked to be yyyy-mm-dd when posts are read. */
export function formatDate(date: string): string {
  const [year, month, day] = date.split('-');
  return `${day}.${month}.${year}`;
}
