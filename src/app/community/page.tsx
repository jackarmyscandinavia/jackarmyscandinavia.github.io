import type { Metadata } from 'next';

import ContentPage from '@/components/ContentPage';
import SocialButtons from '@/components/SocialButtons';
import { pageMetadata } from '@/lib/metadata';
import { getContentPage } from '@/lib/pages';

import style from './page.module.scss';

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContentPage('community');
  return pageMetadata({ path: '/community', title, description });
}

export default async function CommunityPage() {
  return (
    <>
      <ContentPage page={await getContentPage('community')} />
      <SocialButtons className={style.buttons} />
    </>
  );
}
