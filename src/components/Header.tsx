import type { Ref } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import cn from 'classnames';

import JoinButton from '@/components/JoinButton';
import MenuIcon from '@/components/icons/MenuIcon';
import { clubDetails } from '@/lib/clubDetails';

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
              src="/images/Jack-Army-Scandinavia-Black-128x146.png"
              alt={`${clubDetails.name} Logo`}
              fill={true}
              sizes={'(min-width: 40rem) 128px, 80px'}
            />
          </div>
          <span className={style.title}>{clubDetails.name}</span>
          <span className={style.subtitle}>Official Swansea City Supporters Club</span>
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
