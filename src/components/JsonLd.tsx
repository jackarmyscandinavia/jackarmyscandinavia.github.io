type JsonLdProps = {
  /** A schema.org object, such as an Organization or a NewsArticle. */
  data: Record<string, unknown>;
};

/**
 * Structured data (JSON-LD) that tells search engines what the page is about. A plain script tag, as the Next.js
 * guide recommends: it is data, not code to run. "<" is escaped so no text in it can close the tag.
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c'),
      }}
    />
  );
}
