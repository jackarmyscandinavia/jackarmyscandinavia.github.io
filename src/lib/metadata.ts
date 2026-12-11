import type { Metadata } from 'next';

import { clubDetails } from '@/lib/clubDetails';

/** Title of the front page, and of any page that sets none. */
export const siteTitle = `${clubDetails.name} | ${clubDetails.shortDescription}`;

/** Page titles become "Jack Army Scandinavia | <title>". */
export const titleTemplate = `${clubDetails.name} | %s`;

export const defaultShareImage = '/images/Supporter-Flags-Jack-Army-Scandinavia.jpg';

type PageMetadataOptions = {
  title: string;
  description?: string;
  /** Image shown when the page is shared. Defaults to the club's flags. */
  image?: string;
  /** For posts: when it was published (yyyy-mm-dd) and who wrote it. */
  article?: { publishedTime: string; author: string };
};

/**
 * Title, description and sharing (Open Graph) tags for one page. A page's openGraph replaces the root layout's
 * entirely, so this always fills in every field.
 */
export function pageMetadata({ title, description, image, article }: PageMetadataOptions): Metadata {
  const shared = {
    title: titleTemplate.replace('%s', title),
    description: description ?? clubDetails.description,
    images: image ?? defaultShareImage,
  };
  return {
    title,
    description: shared.description,
    openGraph: article
      ? { ...shared, type: 'article', publishedTime: article.publishedTime, authors: [article.author] }
      : { ...shared, type: 'website' },
  };
}
