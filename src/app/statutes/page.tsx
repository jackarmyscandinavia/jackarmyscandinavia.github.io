import type { Metadata } from 'next';

import ContentPage from '@/components/ContentPage';
import { pageMetadata } from '@/lib/metadata';
import { getContentPage } from '@/lib/pages';

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContentPage('statutes');
  return pageMetadata({ path: '/statutes', title, description });
}

export default async function StatutesPage() {
  return <ContentPage page={await getContentPage('statutes')} />;
}
