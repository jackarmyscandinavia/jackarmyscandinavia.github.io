import type { MetadataRoute } from 'next';

import { footerNav, mainNav } from '@/config/navigation';
import { absoluteUrl } from '@/lib/metadata';
import { getAllPostMeta } from '@/lib/posts';

/** Every page on the site: the pages in the menus, then each post. Built with the site, so a new post is in it at once. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPostMeta();
  // The front page lists the posts, so it changed when the newest one was published.
  const newest = posts[0]?.date;

  const pages = [...mainNav, ...footerNav].map(({ href }) => ({
    url: absoluteUrl(href),
    ...(href === '/' && newest && { lastModified: newest }),
  }));

  return [...pages, ...posts.map((post) => ({ url: absoluteUrl(`/posts/${post.slug}`), lastModified: post.date }))];
}
