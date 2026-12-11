import cn from 'classnames';

import DiscordIcon from '@/components/icons/DiscordIcon';
import FacebookIcon from '@/components/icons/FacebookIcon';
import { clubDetails } from '@/lib/clubDetails';

import style from './SocialButtons.module.scss';

type SocialButtonsProps = {
  className?: string;
  /** Smaller buttons, for under a post or in the front page banner. */
  small?: boolean;
  /** Just the service's name, where the text beside the buttons already says what they are for. */
  short?: boolean;
};

/** Buttons to the club's Discord server and Facebook page, in their own colours so they are known at a glance. */
export default function SocialButtons({ className, small, short }: SocialButtonsProps) {
  return (
    <div className={cn(className, style.buttons, small && style.small)}>
      <a
        className={cn('button', style.button, style.discord)}
        href={clubDetails.discordLink}
        target="_blank"
        rel="noopener noreferrer"
      >
        <DiscordIcon className={style.icon} />
        {short ? 'Discord' : 'Bli med på Discord'}
        <span className="visually-hidden"> (åpnes i nytt vindu)</span>
      </a>
      <a
        className={cn('button', style.button, style.facebook)}
        href={clubDetails.facebookLink}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FacebookIcon className={style.icon} />
        {short ? 'Facebook' : 'Følg oss på Facebook'}
        <span className="visually-hidden"> (åpnes i nytt vindu)</span>
      </a>
    </div>
  );
}
