import cn from 'classnames';

import { clubDetails } from '@/lib/clubDetails';

type JoinButtonProps = {
  className?: string;
};

/** Link to the external sign-up form, styled as a button. */
export default function JoinButton({ className }: JoinButtonProps) {
  return (
    <a className={cn('button', className)} href={clubDetails.joinLink} target="_blank" rel="noopener noreferrer">
      Bli medlem!<span className="visually-hidden"> (åpnes i nytt vindu)</span>
    </a>
  );
}
