import fs from 'fs';
import path from 'path';
import type { Root } from 'hast';

import {
  type Frontmatter,
  optionalObject,
  optionalString,
  requireDate,
  requireObject,
  requireString,
} from '@/lib/frontmatter';
import { getImageSize, type ImageSize } from '@/lib/imageSize';
import { readMarkdownFile } from '@/lib/markdown';

const postsDirectory = 'data/posts';

export type Author = {
  name: string;
};

/** What the front page needs to list a post. */
export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  /** The image's path in public/ and its size in pixels, read from the file. */
  coverImage: ImageSize & { src: string };
  author: Author;
};

export type PostData = PostMeta & {
  /** Image shown when the post is shared. Defaults to the cover image. */
  ogImage: string;
  embeddedYouTube?: string;
  /** The post body, shown with components/Markdown. */
  content: Root;
};

async function readPost(slug: string) {
  const file = path.join('data/posts', `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  return { file, ...(await readMarkdownFile(file)) };
}

function parseMeta(slug: string, data: Frontmatter, file: string): PostMeta {
  return {
    slug,
    title: requireString(data, 'title', file),
    date: requireDate(data, 'date', file),
    excerpt: requireString(data, 'excerpt', file),
    coverImage: coverImage(requireString(data, 'coverImage', file), file),
    author: { name: requireString(requireObject(data, 'author', file), 'name', `${file} (author)`) },
  };
}

function coverImage(src: string, file: string): PostMeta['coverImage'] {
  return { src, ...getImageSize(src, file) };
}

export function getPostSlugs(): string[] {
  return fs
    .readdirSync(postsDirectory)
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.replace(/\.md$/, ''));
}

/** All posts, newest first. */
export async function getAllPostMeta(): Promise<PostMeta[]> {
  const posts = await Promise.all(
    getPostSlugs().map(async (slug) => {
      const { data, file } = (await readPost(slug))!;
      return parseMeta(slug, data, file);
    }),
  );
  return posts.sort((a, b) => (a.date > b.date ? -1 : a.date < b.date ? 1 : 0));
}

/** One post with its body, or null when there is no post with that slug. */
export async function getPost(slug: string): Promise<PostData | null> {
  const post = await readPost(slug);
  if (!post) return null;
  const { data, content, file } = post;
  const meta = parseMeta(slug, data, file);
  const ogImage = optionalObject(data, 'ogImage', file);
  return {
    ...meta,
    ogImage: (ogImage && optionalString(ogImage, 'url', `${file} (ogImage)`)) ?? meta.coverImage.src,
    embeddedYouTube: optionalString(data, 'embeddedYouTube', file),
    content,
  };
}
