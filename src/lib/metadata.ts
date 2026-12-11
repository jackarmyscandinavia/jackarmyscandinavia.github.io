import type { Metadata } from 'next';

import { clubDetails } from '@/lib/clubDetails';

/** Title of the front page, and of any page that sets none. */
const siteTitle = `${clubDetails.name} | ${clubDetails.shortDescription}`;

/** Page titles become "Jack Army Scandinavia | <title>". */
const titleTemplate = `${clubDetails.name} | %s`;

/** The club's flags: shared when a page has no image of its own. Its size is given so sharing previews draw at once. */
const defaultShareImage = { url: '/images/Supporter-Flags-Jack-Army-Scandinavia.jpg', width: 1024, height: 576 };

/** The club's logo, for search engines (see components/JsonLd). */
export const logoPath = '/images/Jack-Army-Scandinavia-Black.png';

/** The full address of a path on the live site, e.g. "/about" -> "https://swanseacity.no/about". Encodes spaces. */
export function absoluteUrl(path: string): string {
  return new URL(path, clubDetails.website).href;
}

/** The sharing (Open Graph) fields every page fills in, with the site's defaults. */
function sharedFields(path: string | undefined, fullTitle: string, description?: string, image?: string) {
  return {
    title: fullTitle,
    description: description ?? clubDetails.description,
    ...(path && { url: path }),
    siteName: clubDetails.name,
    locale: 'nb_NO',
    images: image ?? defaultShareImage,
  };
}

/**
 * Metadata for the whole site, set in the root layout. Icons and the web manifest come from the files in
 * src/app (favicon.ico, icon1.png, icon2.png, apple-icon.png, manifest.ts).
 *
 * No canonical URL here: it would be inherited by every page that sets none, the 404 page included. Each page sets
 * its own with pageMetadata.
 */
export const siteMetadata: Metadata = {
  // Turns relative URLs, such as sharing images, into full addresses on the live site.
  metadataBase: new URL(clubDetails.website),
  title: { default: siteTitle, template: titleTemplate },
  description: clubDetails.description,
  // No url: pages that set no metadata of their own, such as the 404 page, are not at any one address.
  openGraph: { ...sharedFields(undefined, siteTitle), type: 'website' },
  // Next fills in the title, description and image from openGraph.
  twitter: { card: 'summary_large_image' },
};

type PageMetadataOptions = {
  /** The page's address on the site, e.g. "/about". Becomes its canonical URL. */
  path: string;
  /** Leave out for the front page, which uses the site's title. */
  title?: string;
  description?: string;
  /** Image shown when the page is shared. Defaults to the club's flags. */
  image?: string;
  /** For posts: when it was published (yyyy-mm-dd) and who wrote it. */
  article?: { publishedTime: string; author: string };
};

/**
 * Title, description, canonical URL and sharing tags for one page. A page's openGraph replaces the root layout's
 * entirely, so this always fills in every field.
 */
export function pageMetadata({ path, title, description, image, article }: PageMetadataOptions): Metadata {
  const shared = sharedFields(path, title ? titleTemplate.replace('%s', title) : siteTitle, description, image);
  return {
    ...(title && { title }),
    description: shared.description,
    alternates: { canonical: path },
    openGraph: article
      ? { ...shared, type: 'article', publishedTime: article.publishedTime, authors: [article.author] }
      : { ...shared, type: 'website' },
  };
}
