import type { Metadata } from 'next';

import ContentPage from '@/components/ContentPage';
import { pageMetadata } from '@/lib/metadata';
import { getContentPage } from '@/lib/pages';

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContentPage('about');
  return pageMetadata({ path: '/about', title, description });
}

export default async function AboutPage() {
  return <ContentPage page={await getContentPage('about')} />;
}
