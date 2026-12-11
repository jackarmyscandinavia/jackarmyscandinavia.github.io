export type NavLink = {
  href: string;
  label: string;
};

/** The main menu, in the header. */
export const mainNav: NavLink[] = [
  { href: '/', label: 'Hjem' },
  { href: '/about', label: 'Om oss' },
  { href: '/membership', label: 'Medlemskap' },
  { href: '/community', label: 'Fellesskap' },
];

/** Links to the club's terms, in the footer. */
export const footerNav: NavLink[] = [
  { href: '/statutes', label: 'Vedtekter' },
  { href: '/conditions', label: 'Betingelser for medlemskap' },
];
