import type { Metadata } from 'next';

import ContentPage from '@/components/ContentPage';
import { pageMetadata } from '@/lib/metadata';
import { getContentPage } from '@/lib/pages';

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContentPage('conditions');
  return pageMetadata({ path: '/conditions', title, description });
}

export default async function ConditionsPage() {
  return <ContentPage page={await getContentPage('conditions')} />;
}
