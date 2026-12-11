import type { Metadata } from 'next';

import ContentPage from '@/components/ContentPage';
import JoinButton from '@/components/JoinButton';
import { pageMetadata } from '@/lib/metadata';
import { getContentPage } from '@/lib/pages';

import style from './page.module.scss';

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContentPage('membership');
  return pageMetadata({ path: '/membership', title, description });
}

export default async function MembershipPage() {
  return (
    <>
      <ContentPage page={await getContentPage('membership')} />
      <div className={style.joinButtonContainer}>
        <JoinButton className={style.joinButton} />
      </div>
    </>
  );
}
