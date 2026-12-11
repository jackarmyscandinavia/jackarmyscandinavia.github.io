import Link from 'next/link';
import cn from 'classnames';

import DiscordIcon from '@/components/icons/DiscordIcon';
import FacebookIcon from '@/components/icons/FacebookIcon';
import { footerNav } from '@/config/navigation';
import { clubDetails, phoneHref } from '@/lib/clubDetails';

import style from './Footer.module.scss';

type FooterProps = {
  className?: string;
};

// The year the site was launched. The pages are built ahead of time, so the end year is the year of the build.
const FIRST_YEAR = 2023;

export default function Footer({ className }: FooterProps) {
  const year = new Date().getFullYear();
  const years = year > FIRST_YEAR ? `${FIRST_YEAR}–${year}` : `${FIRST_YEAR}`;
  const { address } = clubDetails;

  return (
    <footer className={cn(className, style.footer)}>
      <div className={style.basedata}>
        <span>© {years}</span>
        <span>{clubDetails.name}</span>
        <span>{`Org.nr.: ${clubDetails.orgnr}`}</span>
      </div>
      <address className={style.address}>
        <span>{address.first}</span>
        {address.second && <span>{address.second}</span>}
        <span>
          {address.zip} {address.city}
        </span>
        <span>{address.country.toUpperCase()}</span>
        <a href={`mailto:${clubDetails.email}`}>{clubDetails.email}</a>
        <span>
          Tlf.: <a href={phoneHref}>{clubDetails.phone}</a>
        </span>
      </address>
      <nav className={style.social} aria-label="Følg oss">
        <a href={clubDetails.discordLink} target="_blank" rel="noopener noreferrer">
          <DiscordIcon className={style.icon} />
          Discord<span className="visually-hidden"> (åpnes i nytt vindu)</span>
        </a>
        <a href={clubDetails.facebookLink} target="_blank" rel="noopener noreferrer">
          <FacebookIcon className={style.icon} />
          Facebook<span className="visually-hidden"> (åpnes i nytt vindu)</span>
        </a>
      </nav>
      <nav className={style.conditions} aria-label="Vilkår">
        {footerNav.map(({ href, label }) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
