'use client';

import { useCallback, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';

type SiteHeaderProps = {
  headerClassName?: string;
  navClassName?: string;
};

const MENU_ID = 'main-menu';

/** The header and the main menu, which share the open/closed state of the menu on small screens. */
export default function SiteHeader({ headerClassName, navClassName }: SiteHeaderProps) {
  const pathname = usePathname();
  // The page the menu was opened on: following a menu link to another page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const isMenuOpen = openOn === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setOpenOn(null);
    // Return focus to the button that opened the menu.
    menuButtonRef.current?.focus();
  }, []);

  return (
    <>
      <Header
        className={headerClassName}
        isMenuOpen={isMenuOpen}
        menuId={MENU_ID}
        menuButtonRef={menuButtonRef}
        onMenuIconClick={() => setOpenOn(isMenuOpen ? null : pathname)}
      />
      <Navigation className={navClassName} id={MENU_ID} isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  );
}
