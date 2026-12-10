import React, { useCallback, useRef, useState } from 'react';
import cn from 'classnames';

import Header from 'src/components/Header';
import Footer from 'src/components/footer';
import Meta from 'src/components/meta';
import Navigation from 'src/components/Navigation';

import style from 'src/styles/components/DefaultLayout.module.scss';

type Props = {
  children: React.ReactNode;
  className?: string;
};

const MENU_ID = 'main-menu';

const Layout = ({ children, className }: Props) => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    // Return focus to the button that opened the menu.
    menuButtonRef.current?.focus();
  }, []);

  return (
    <div className={cn(className, style.layout)}>
      <Meta />
      <a className={style.skipLink} href="#main">
        Hopp til innhold
      </a>
      <Header
        className={style.header}
        isMenuOpen={isMenuOpen}
        menuId={MENU_ID}
        menuButtonRef={menuButtonRef}
        onMenuIconClick={() => setMenuOpen(!isMenuOpen)}
      />
      <Navigation className={style.nav} id={MENU_ID} isOpen={isMenuOpen} onClose={closeMenu} />
      <main id="main" tabIndex={-1} className={style.main}>
        {children}
      </main>
      <Footer className={style.footer} />
    </div>
  );
};

export default Layout;
