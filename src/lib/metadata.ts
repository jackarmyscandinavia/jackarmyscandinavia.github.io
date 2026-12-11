import type { Metadata } from 'next';

import { clubDetails } from '@/lib/clubDetails';

/** Title of the front page, and of any page that sets none. */
const siteTitle = `${clubDetails.name} | ${clubDetails.shortDescription}`;

/** Page titles become "Jack Army Scandinavia | <title>". */
const titleTemplate = `${clubDetails.name} | %s`;

const defaultShareImage = '/images/Supporter-Flags-Jack-Army-Scandinavia.jpg';

/** The sharing (Open Graph) fields every page fills in, with the site's defaults. */
function sharedFields(fullTitle: string, description?: string, image?: string) {
  return {
    title: fullTitle,
    description: description ?? clubDetails.description,
    images: image ?? defaultShareImage,
  };
}

/**
 * Metadata for the whole site, set in the root layout. Icons and the web manifest come from the files in
 * src/app (favicon.ico, icon1.png, icon2.png, apple-icon.png, manifest.ts).
 */
export const siteMetadata: Metadata = {
  // Turns relative URLs, such as sharing images, into full addresses on the live site.
  metadataBase: new URL(clubDetails.website),
  title: { default: siteTitle, template: titleTemplate },
  description: clubDetails.description,
  openGraph: { ...sharedFields(siteTitle), type: 'website' },
};

type PageMetadataOptions = {
  title: string;
  description?: string;
  /** Image shown when the page is shared. Defaults to the club's flags. */
  image?: string;
  /** For posts: when it was published (yyyy-mm-dd) and who wrote it. */
  article?: { publishedTime: string; author: string };
};

/**
 * Title, description and sharing tags for one page. A page's openGraph replaces the root layout's entirely, so
 * this always fills in every field.
 */
export function pageMetadata({ title, description, image, article }: PageMetadataOptions): Metadata {
  const shared = sharedFields(titleTemplate.replace('%s', title), description, image);
  return {
    title,
    description: shared.description,
    openGraph: article
      ? { ...shared, type: 'article', publishedTime: article.publishedTime, authors: [article.author] }
      : { ...shared, type: 'website' },
  };
}
