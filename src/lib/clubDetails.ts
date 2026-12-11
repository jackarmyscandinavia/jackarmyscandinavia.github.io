import details from '../../data/clubdetails.json';

export type ClubDetails = typeof details;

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
