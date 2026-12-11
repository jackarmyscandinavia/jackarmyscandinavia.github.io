'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import cn from 'classnames';

import CloseIcon from '@/components/icons/CloseIcon';
import { mainNav } from '@/config/navigation';

import style from './Navigation.module.scss';

type NavigationProps = {
  className?: string;
  id?: string;
  isOpen: boolean;
  onClose?: () => void;
};

export default function Navigation({ className, id, isOpen, onClose }: NavigationProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // When the mobile menu opens, move focus into it and let Escape close it.
  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <nav className={cn(className, style.navigationWrapper)} aria-label="Hovedmeny">
      <div id={id} className={cn(style.navigation, isOpen && style.open)}>
        <ul className={style.menu}>
          {mainNav.map(({ href, label }) => (
            <li key={href} className={style.item}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
        <button
          ref={closeButtonRef}
          type="button"
          className={style.close}
          aria-label="Lukk meny"
          onClick={() => onClose?.()}
        >
          <CloseIcon className={style.closeIcon} />
        </button>
      </div>
    </nav>
  );
}
