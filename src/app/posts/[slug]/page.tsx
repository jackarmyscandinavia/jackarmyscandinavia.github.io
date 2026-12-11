import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import Post from '@/components/Post';
import { pageMetadata } from '@/lib/metadata';
import { getPost, getPostSlugs } from '@/lib/posts';

// Only the posts in data/posts exist: any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/posts/[slug]'>): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    image: post.ogImage,
    article: { publishedTime: post.date, author: post.author.name },
  });
}

export default async function PostPage({ params }: PageProps<'/posts/[slug]'>) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return <Post post={post} />;
}
