import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

import {
  type Frontmatter,
  optionalObject,
  optionalString,
  requireDate,
  requireObject,
  requireString,
} from '@/lib/frontmatter';
import { markdownToHtml } from '@/lib/markdown';

const postsDirectory = path.join(process.cwd(), 'data/posts');

export type Author = {
  name: string;
};

/** What the front page needs to list a post. */
export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  coverImage: string;
  author: Author;
};

export type PostData = PostMeta & {
  /** Image shown when the post is shared. Defaults to the cover image. */
  ogImage: string;
  embeddedYouTube?: string;
  /** The post body, rendered to HTML. */
  html: string;
};

function readPostFile(slug: string): { data: Frontmatter; content: string; file: string } | null {
  const file = path.join('data/posts', `${slug}.md`);
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  const { data, content } = matter(fs.readFileSync(fullPath, 'utf8'));
  return { data, content, file };
}

function parseMeta(slug: string, data: Frontmatter, file: string): PostMeta {
  return {
    slug,
    title: requireString(data, 'title', file),
    date: requireDate(data, 'date', file),
    excerpt: requireString(data, 'excerpt', file),
    coverImage: requireString(data, 'coverImage', file),
    author: { name: requireString(requireObject(data, 'author', file), 'name', `${file} (author)`) },
  };
}

export function getPostSlugs(): string[] {
  return fs
    .readdirSync(postsDirectory)
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.replace(/\.md$/, ''));
}

/** All posts, newest first. */
export function getAllPostMeta(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => {
      const { data, file } = readPostFile(slug)!;
      return parseMeta(slug, data, file);
    })
    .sort((a, b) => (a.date > b.date ? -1 : a.date < b.date ? 1 : 0));
}

/** One post with its body rendered to HTML, or null when there is no post with that slug. */
export async function getPost(slug: string): Promise<PostData | null> {
  const post = readPostFile(slug);
  if (!post) return null;
  const { data, content, file } = post;
  const meta = parseMeta(slug, data, file);
  const ogImage = optionalObject(data, 'ogImage', file);
  return {
    ...meta,
    ogImage: (ogImage && optionalString(ogImage, 'url', `${file} (ogImage)`)) ?? meta.coverImage,
    embeddedYouTube: optionalString(data, 'embeddedYouTube', file),
    html: await markdownToHtml(content),
  };
}
