import { remark } from 'remark';
import html from 'remark-html';
import { defaultSchema } from 'hast-util-sanitize';

type MarkdownNode = {
  type: string;
  url?: string;
  data?: { hProperties?: Record<string, unknown> };
  children?: MarkdownNode[];
};

const isExternal = (url: string) => /^https?:\/\//i.test(url);

/** Opens links to other sites in a new tab, like the hand-written links on the site do. */
function externalLinksInNewTab() {
  const visit = (node: MarkdownNode) => {
    if (node.type === 'link' && node.url && isExternal(node.url)) {
      node.data = {
        ...node.data,
        hProperties: { ...node.data?.hProperties, target: '_blank', rel: 'noopener noreferrer' },
      };
    }
    node.children?.forEach(visit);
  };
  return (tree: MarkdownNode) => visit(tree);
}

// The default safe schema, plus the two link attributes added above.
const schema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    a: [...(defaultSchema.attributes?.a ?? []), 'target', 'rel'],
  },
};

export async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark().use(externalLinksInNewTab).use(html, { sanitize: schema }).process(markdown);
  return result.toString();
}
