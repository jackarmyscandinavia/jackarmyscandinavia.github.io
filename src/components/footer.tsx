import Link from 'next/link';
import cn from 'classnames';

import details from 'data/clubdetails.json';
import style from 'src/styles/components/footer.module.scss';

type FooterProps = {
  className?: string;
};

// Norwegian number written with spaces, e.g. "906 50 981" -> "tel:+4790650981".
const phoneHref = `tel:+47${details.phone.replace(/\s/g, '')}`;

const Footer: React.FunctionComponent<FooterProps> = ({ className }: FooterProps) => {
  return (
    <footer className={cn(className, style.footer)}>
      <div className={style.basedata}>
        <span>{String.fromCodePoint(0x000a9)} 2023</span>
        <span>{`${details.name}`}</span>
        <span>{`Org.nr.: ${details.orgnr}`}</span>
      </div>
      <address className={style.address}>
        <span>{details.address.first}</span>
        {details.address.second && <span>{details.address.second}</span>}
        <span>
          {details.address.zip} {details.address.city}
        </span>
        <span>{details.address.country.toUpperCase()}</span>
        <a href={`mailto:${details.email}`}>{details.email}</a>
        <span>
          Tlf.: <a href={phoneHref}>{details.phone}</a>
        </span>
      </address>
      <nav className={style.conditions} aria-label="Vilkår">
        <Link href="/statutes">{'Vedtekter'}</Link>
        <Link href="/conditions">{'Betingelser for medlemskap'}</Link>
      </nav>
    </footer>
  );
};

export default Footer;
