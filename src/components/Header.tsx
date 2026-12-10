import type { Ref } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import cn from 'classnames';

import logo from 'public/images/Jack-Army-Scandinavia-Black-128x146.png';
import style from 'src/styles/components/Header.module.scss';
import MenuIcon from 'src/components/icons/MenuIcon';

import clubdetails from 'data/clubdetails.json';

type HeaderProps = {
  className?: string;
  isMenuOpen?: boolean;
  menuId?: string;
  menuButtonRef?: Ref<HTMLButtonElement>;
  onMenuIconClick?: () => void;
};

const Header = ({ className, isMenuOpen, menuId, menuButtonRef, onMenuIconClick }: HeaderProps) => {
  return (
    <header className={cn(className, style.headerWrapper)}>
      <div className={style.header}>
        <Link className={style.homelink} href="/">
          <div className={style.logowrapper}>
            <Image
              className={style.logo}
              src={logo}
              alt={`${clubdetails.name} Logo`}
              fill={true}
              sizes={'(min-width: 40rem) 128px, 80px'}
            />
          </div>
          <span className={style.title}>{`${clubdetails.name}`}</span>
          <span className={style.subtitle}>Official Swansea City Supporters Club</span>
        </Link>
        <a
          className={cn('button', style.joinButton)}
          href={clubdetails.joinLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Bli medlem!<span className="visually-hidden"> (åpnes i nytt vindu)</span>
        </a>
        <button
          ref={menuButtonRef}
          type="button"
          className={style.menuButton}
          aria-label="Meny"
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
          onClick={onMenuIconClick}
        >
          <MenuIcon className={style.menuIcon} />
        </button>
      </div>
    </header>
  );
};

export default Header;
