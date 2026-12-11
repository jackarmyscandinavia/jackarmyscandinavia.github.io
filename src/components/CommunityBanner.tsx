import Link from 'next/link';
import cn from 'classnames';

import SocialButtons from '@/components/SocialButtons';

import style from './CommunityBanner.module.scss';

type CommunityBannerProps = {
  className?: string;
};

/** A slim strip at the top of the front page: where the club is active between posts, and how to join in. */
export default function CommunityBanner({ className }: CommunityBannerProps) {
  return (
    <section className={cn(className, style.banner)} aria-label="Bli med i fellesskapet">
      <p className={style.text}>
        Vi følger kampene sammen i chatten på Discord, og deler nyheter på Facebook.{' '}
        <Link href="/community">Les mer</Link>
      </p>
      <SocialButtons className={style.buttons} small short />
    </section>
  );
}
