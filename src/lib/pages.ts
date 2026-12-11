import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

import { fillClubDetails } from '@/lib/clubDetails';
import { optionalNumber, optionalObject, optionalString, requireString } from '@/lib/frontmatter';
import { markdownToHtml } from '@/lib/markdown';

const pagesDirectory = path.join(process.cwd(), 'data/pages');

export type PageImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Which side the image floats to beside the text. */
  float: 'left' | 'right';
};

/** A text page written in markdown in data/pages/, such as the statutes. */
export type ContentPage = {
  /** Used in the browser tab and when the page is shared. */
  title: string;
  /** The page's main heading. Defaults to the title. */
  heading: string;
  description?: string;
  image?: PageImage;
  html: string;
};

export async function getContentPage(name: string): Promise<ContentPage> {
  const file = path.join('data/pages', `${name}.md`);
  const { data, content } = matter(fs.readFileSync(path.join(pagesDirectory, `${name}.md`), 'utf8'));

  const title = requireString(data, 'title', file);
  const imageData = optionalObject(data, 'image', file);
  let image: PageImage | undefined;
  if (imageData) {
    const imageFile = `${file} (image)`;
    const float = optionalString(imageData, 'float', imageFile) ?? 'right';
    if (float !== 'left' && float !== 'right') {
      throw new Error(`${imageFile}: "float" must be left or right`);
    }
    image = {
      src: requireString(imageData, 'src', imageFile),
      alt: requireString(imageData, 'alt', imageFile),
      width: optionalNumber(imageData, 'width', imageFile) ?? 256,
      height: optionalNumber(imageData, 'height', imageFile) ?? 256,
      caption: optionalString(imageData, 'caption', imageFile),
      float,
    };
  }

  return {
    title,
    heading: optionalString(data, 'heading', file) ?? title,
    description: optionalString(data, 'description', file),
    image,
    html: await markdownToHtml(fillClubDetails(content, file)),
  };
}
