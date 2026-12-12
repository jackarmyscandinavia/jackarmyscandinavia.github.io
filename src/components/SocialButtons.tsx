import cn from 'classnames';

import DiscordIcon from '@/components/icons/DiscordIcon';
import FacebookIcon from '@/components/icons/FacebookIcon';
import { clubDetails } from '@/lib/clubDetails';

import style from './SocialButtons.module.scss';

type SocialButtonProps = {
  className?: string;
  label?: string;
  /** A smaller button, for under a post or beside a heading. */
  small?: boolean;
};

type DiscordButtonProps = SocialButtonProps & {
  /** An invite to a particular channel, instead of the server's general one. */
  href?: string;
};

export function DiscordButton({
  className,
  label = 'Bli med på Discord',
  small,
  href = clubDetails.discordLink,
}: DiscordButtonProps) {
  return (
    <a
      className={cn(className, 'button', style.button, style.discord, small && style.small)}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <DiscordIcon className={style.icon} />
      {label}
      <span className="visually-hidden"> (åpnes i nytt vindu)</span>
    </a>
  );
}

export function FacebookButton({ className, label = 'Følg oss på Facebook', small }: SocialButtonProps) {
  return (
    <a
      className={cn(className, 'button', style.button, style.facebook, small && style.small)}
      href={clubDetails.facebookLink}
      target="_blank"
      rel="noopener noreferrer"
    >
      <FacebookIcon className={style.icon} />
      {label}
      <span className="visually-hidden"> (åpnes i nytt vindu)</span>
    </a>
  );
}

type SocialButtonsProps = {
  className?: string;
  small?: boolean;
};

/** Buttons to the club's Discord server and Facebook page, in their own colours so they are known at a glance. */
export default function SocialButtons({ className, small }: SocialButtonsProps) {
  return (
    <div className={cn(className, style.buttons)}>
      <DiscordButton small={small} />
      <FacebookButton small={small} />
    </div>
  );
}
