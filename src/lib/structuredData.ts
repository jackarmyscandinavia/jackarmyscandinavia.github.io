import { clubDetails, phoneHref } from '@/lib/clubDetails';
import { absoluteUrl, logoPath } from '@/lib/metadata';
import type { PostData } from '@/lib/posts';

const organizationId = absoluteUrl('/#organization');

/** The club, for the front page. Posts refer to it by its @id as their publisher. */
export function organizationData() {
  const { address } = clubDetails;
  return {
    '@type': 'SportsOrganization',
    '@id': organizationId,
    name: clubDetails.name,
    description: clubDetails.description,
    url: absoluteUrl('/'),
    logo: absoluteUrl(logoPath),
    email: clubDetails.email,
    telephone: phoneHref.replace(/^tel:/, ''),
    taxID: clubDetails.orgnr,
    // The club's own profiles elsewhere, so search engines know they belong to the same club.
    sameAs: [clubDetails.facebookLink, clubDetails.discordLink],
    address: {
      '@type': 'PostalAddress',
      streetAddress: [address.first, address.second].filter(Boolean).join(', '),
      postalCode: address.zip,
      addressLocality: address.city,
      addressCountry: 'NO',
    },
  };
}

/** One post, as a news article. */
export function articleData(post: PostData) {
  return {
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.excerpt,
    image: [absoluteUrl(post.ogImage)],
    datePublished: post.date,
    inLanguage: 'nb',
    mainEntityOfPage: absoluteUrl(`/posts/${post.slug}`),
    author: { '@type': 'Person', name: post.author.name },
    publisher: { '@type': 'Organization', '@id': organizationId, name: clubDetails.name, logo: absoluteUrl(logoPath) },
  };
}
