// Small checks for the frontmatter of the markdown files in data/. A missing or misspelt field fails the build
// with the file name, instead of showing up as "undefined" on the site.

export type Frontmatter = Record<string, unknown>;

export class FrontmatterError extends Error {
  constructor(file: string, message: string) {
    super(`${file}: ${message}`);
    this.name = 'FrontmatterError';
  }
}

export function requireString(data: Frontmatter, key: string, file: string): string {
  const value = data[key];
  if (typeof value !== 'string' || value.trim() === '') {
    throw new FrontmatterError(file, `"${key}" must be a non-empty text value`);
  }
  return value;
}

export function optionalString(data: Frontmatter, key: string, file: string): string | undefined {
  if (data[key] === undefined || data[key] === null) return undefined;
  return requireString(data, key, file);
}

export function optionalNumber(data: Frontmatter, key: string, file: string): number | undefined {
  const value = data[key];
  if (value === undefined || value === null) return undefined;
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new FrontmatterError(file, `"${key}" must be a number`);
  }
  return value;
}

export function requireObject(data: Frontmatter, key: string, file: string): Frontmatter {
  const value = data[key];
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new FrontmatterError(file, `"${key}" must be a group of fields`);
  }
  return value as Frontmatter;
}

export function optionalObject(data: Frontmatter, key: string, file: string): Frontmatter | undefined {
  if (data[key] === undefined || data[key] === null) return undefined;
  return requireObject(data, key, file);
}

/** A date written as yyyy-mm-dd. YAML turns an unquoted date into a Date object, so accept that too. */
export function requireDate(data: Frontmatter, key: string, file: string): string {
  const value = data[key];
  const text = value instanceof Date ? value.toISOString().slice(0, 10) : value;
  if (typeof text !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(text) || Number.isNaN(Date.parse(text))) {
    throw new FrontmatterError(file, `"${key}" must be a date written as yyyy-mm-dd`);
  }
  return text;
}
