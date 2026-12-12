'use client';

import { useId, useState } from 'react';
import cn from 'classnames';

import type { TableRow, Zone } from '@/lib/football';

import style from './LeagueTable.module.scss';

/** Rows shown before the table is unfolded: Swansea and the teams around them. */
const SHORT_LENGTH = 7;

const zones: { zone: Zone; label: string }[] = [
  { zone: 'promotion', label: 'Opprykk' },
  { zone: 'playoff', label: 'Kvalifisering til opprykk' },
  { zone: 'relegation', label: 'Nedrykk' },
];

function rowsAroundSwansea(rows: TableRow[]): TableRow[] {
  const index = rows.findIndex((row) => row.isSwansea);
  const start = Math.max(0, Math.min(index - Math.floor(SHORT_LENGTH / 2), rows.length - SHORT_LENGTH));
  return rows.slice(start, start + SHORT_LENGTH);
}

type LeagueTableProps = {
  rows: TableRow[];
  caption: string;
};

export default function LeagueTable({ rows, caption }: LeagueTableProps) {
  const [showAll, setShowAll] = useState(false);
  const id = useId();
  const shownRows = showAll ? rows : rowsAroundSwansea(rows);
  const shownZones = zones.filter(({ zone }) => shownRows.some((row) => row.zone === zone));
  return (
    <>
      <table id={id} className={style.table}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">
              <abbr title="Plassering">#</abbr>
            </th>
            <th scope="col" className={style.team}>
              Lag
            </th>
            <th scope="col">
              <abbr title="Kamper">K</abbr>
            </th>
            <th scope="col" className={style.wide}>
              <abbr title="Vunnet">V</abbr>
            </th>
            <th scope="col" className={style.wide}>
              <abbr title="Uavgjort">U</abbr>
            </th>
            <th scope="col" className={style.wide}>
              <abbr title="Tapt">T</abbr>
            </th>
            <th scope="col">
              <abbr title="Målforskjell">+/−</abbr>
            </th>
            <th scope="col">
              <abbr title="Poeng">P</abbr>
            </th>
          </tr>
        </thead>
        <tbody>
          {shownRows.map((row, index) => (
            <tr
              key={row.team}
              className={cn(
                row.isSwansea && style.swansea,
                index < shownRows.length - 1 && row.zone !== shownRows[index + 1].zone && style.zoneEnd,
              )}
            >
              <td className={cn(style.position, row.zone && style[row.zone])}>
                {row.position}
                {row.zone && (
                  <span className="visually-hidden"> ({zones.find(({ zone }) => zone === row.zone)?.label})</span>
                )}
              </td>
              <th scope="row" className={style.team}>
                {row.team}
              </th>
              <td>{row.played}</td>
              <td className={style.wide}>{row.won}</td>
              <td className={style.wide}>{row.drawn}</td>
              <td className={style.wide}>{row.lost}</td>
              <td>
                {row.goalDifference > 0 ? `+${row.goalDifference}` : String(row.goalDifference).replace('-', '−')}
              </td>
              <td className={style.points}>{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {shownZones.length > 0 && (
        // Screen readers get the same labels in the table itself.
        <ul className={style.legend} aria-hidden="true">
          {shownZones.map(({ zone, label }) => (
            <li key={zone} className={style[zone]}>
              {label}
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        className={style.toggle}
        aria-expanded={showAll}
        aria-controls={id}
        onClick={() => setShowAll(!showAll)}
      >
        {showAll ? 'Vis mindre' : 'Vis hele tabellen'}
      </button>
    </>
  );
}
