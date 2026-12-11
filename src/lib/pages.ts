import type { Root } from 'hast';
import path from 'path';

import { fillClubDetails } from '@/lib/clubDetails';
import { optionalNumber, optionalObject, optionalString, requireString } from '@/lib/frontmatter';
import { getImageSize } from '@/lib/imageSize';
import { readMarkdownFile } from '@/lib/markdown';

export type PageImage = {
  src: string;
  alt: string;
  /** How wide it is shown, in pixels: "width" in the frontmatter. */
  width: number;
  /** Worked out from the width and the shape of the image file, so the image is never stretched. */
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
  /** The page body, shown with components/Markdown. */
  content: Root;
};

export async function getContentPage(name: string): Promise<ContentPage> {
  const file = path.join('data/pages', `${name}.md`);
  const { data, content } = await readMarkdownFile(file, { fill: (text) => fillClubDetails(text, file) });

  const title = requireString(data, 'title', file);
  const imageData = optionalObject(data, 'image', file);
  let image: PageImage | undefined;
  if (imageData) {
    const imageFile = `${file} (image)`;
    const float = optionalString(imageData, 'float', imageFile) ?? 'right';
    if (float !== 'left' && float !== 'right') {
      throw new Error(`${imageFile}: "float" must be left or right`);
    }
    const src = requireString(imageData, 'src', imageFile);
    const size = getImageSize(src, file);
    const width = optionalNumber(imageData, 'width', imageFile) ?? 256;
    image = {
      src,
      alt: requireString(imageData, 'alt', imageFile),
      width,
      height: Math.round((width * size.height) / size.width),
      caption: optionalString(imageData, 'caption', imageFile),
      float,
    };
  }

  return {
    title,
    heading: optionalString(data, 'heading', file) ?? title,
    description: optionalString(data, 'description', file),
    image,
    content,
  };
}
