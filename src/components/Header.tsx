import type { Ref } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import cn from 'classnames';

import JoinButton from '@/components/JoinButton';
import MenuIcon from '@/components/icons/MenuIcon';
import { clubDetails } from '@/lib/clubDetails';

// Imported rather than named by address: Next.js knows its size, and caches it for good under a name that changes
// with the file. The full-size logo, so it stays sharp on high-resolution screens.
import logo from '../../public/images/Jack-Army-Scandinavia-Black.png';

import style from './Header.module.scss';

type HeaderProps = {
  className?: string;
  isMenuOpen?: boolean;
  menuId?: string;
  menuButtonRef?: Ref<HTMLButtonElement>;
  onMenuIconClick?: () => void;
};

export default function Header({ className, isMenuOpen, menuId, menuButtonRef, onMenuIconClick }: HeaderProps) {
  return (
    <header className={cn(className, style.headerWrapper)}>
      <div className={style.header}>
        <Link className={style.homelink} href="/">
          <div className={style.logowrapper}>
            <Image
              className={style.logo}
              src={logo}
              // The club's name is written right beside it, in the same link.
              alt=""
              fill={true}
              // The box is 5.5rem (3.5rem on phones), less its padding on each side.
              sizes="(min-width: 40rem) 4.5rem, 2.75rem"
              // At the top of every page: don't wait for the browser to work out that it is in view.
              loading="eager"
            />
          </div>
          <span className={style.title}>{clubDetails.name}</span>
          <span className={style.subtitle}>{clubDetails.subtitle}</span>
        </Link>
        <JoinButton className={style.joinButton} />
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
}
