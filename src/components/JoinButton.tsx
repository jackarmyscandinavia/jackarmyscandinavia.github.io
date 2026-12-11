import cn from 'classnames';

import SwanIcon from '@/components/icons/SwanIcon';
import { clubDetails } from '@/lib/clubDetails';

import style from './JoinButton.module.scss';

type JoinButtonProps = {
  className?: string;
};

/** Link to the external sign-up form, styled as a button with the swan, like the Discord and Facebook buttons. */
export default function JoinButton({ className }: JoinButtonProps) {
  return (
    <a
      className={cn('button', style.joinButton, className)}
      href={clubDetails.joinLink}
      target="_blank"
      rel="noopener noreferrer"
    >
      <SwanIcon className={style.icon} />
      Bli medlem<span className="visually-hidden"> (åpnes i nytt vindu)</span>
    </a>
  );
}
