import details from '../../data/clubdetails.json';

/** data/clubdetails.json, edited in the CMS. An empty optional field is left out of the file when it is saved. */
export type ClubDetails = {
  name: string;
  orgnr: string;
  shortDescription: string;
  subtitle: string;
  description: string;
  website: string;
  address: { first: string; second?: string; zip: string; city: string; country: string };
  email: string;
  phone: string;
  /** A Discord invite that never expires. swanseacity.no/discord leads here. */
  discordLink: string;
  /** A Discord invite that never expires, straight to the match chat channel. */
  matchChatLink: string;
  /** The club's Facebook page. swanseacity.no/facebook leads here. */
  facebookLink: string;
  joinLink: string;
  unsubscribeLink: string;
};

export const clubDetails: ClubDetails = details;

/** Norwegian number written with spaces, e.g. "906 50 981" -> "tel:+4790650981". */
export const phoneHref = `tel:+47${clubDetails.phone.replace(/\s/g, '')}`;

/**
 * Replaces placeholders such as {{email}} or {{address.city}} with the club's details, so the text pages in
 * data/pages/ never repeat them. An unknown placeholder fails the build.
 */
export function fillClubDetails(text: string, file: string): string {
  return text.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (placeholder, path: string) => {
    const value = path.split('.').reduce<unknown>((obj, key) => (obj as Record<string, unknown>)?.[key], clubDetails);
    if (typeof value !== 'string') {
      throw new Error(`${file}: unknown placeholder ${placeholder}`);
    }
    return value;
  });
}
