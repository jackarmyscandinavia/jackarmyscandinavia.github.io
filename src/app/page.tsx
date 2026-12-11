import type { Metadata } from 'next';

import CommunityBanner from '@/components/CommunityBanner';
import JsonLd from '@/components/JsonLd';
import PostPreview from '@/components/PostPreview';
import { pageMetadata } from '@/lib/metadata';
import { getAllPostMeta } from '@/lib/posts';
import { organizationData } from '@/lib/structuredData';

import style from './page.module.scss';

export const metadata: Metadata = pageMetadata({ path: '/' });

export default async function HomePage() {
  const posts = await getAllPostMeta();
  return (
    <div className={style.index}>
      <JsonLd data={organizationData()} />
      <h1 className="visually-hidden">Nyheter</h1>
      <CommunityBanner />
      {posts.map((post, index) => (
        // The newest post's image is at the top of the page: load it first, as it is what visitors see first.
        <PostPreview className={style.postPrev} key={post.slug} post={post} preload={index === 0} />
      ))}
    </div>
  );
}
