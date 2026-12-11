import fs from 'fs';
import type { Root } from 'hast';
import type { Root as MdastRoot } from 'mdast';
import rehypeSanitize from 'rehype-sanitize';
import remarkFrontmatter from 'remark-frontmatter';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import { VFile } from 'vfile';
import { matter } from 'vfile-matter';

import type { Frontmatter } from '@/lib/frontmatter';

export type MarkdownFile = {
  /** The YAML frontmatter, to be checked with the helpers in lib/frontmatter. */
  data: Frontmatter;
  /** The body as a sanitized HTML tree, shown with components/Markdown. */
  content: Root;
};

type Options = {
  /** Fills in each placeholder in the text and link addresses; throws on one it doesn't know. */
  fill?: (text: string) => string;
};

/**
 * Reads a markdown file in data/. `file` is the path from the project folder, used in error messages. Raw HTML in
 * the markdown, such as comments, is left out, and the result is sanitized.
 */
export async function readMarkdownFile(file: string, { fill }: Options = {}): Promise<MarkdownFile> {
  const processor = unified()
    .use(remarkParse)
    .use(remarkFrontmatter)
    .use(remarkMatter)
    .use(fill ? [[remarkFill, fill]] : [])
    .use(remarkRehype)
    .use(rehypeSanitize);
  const vfile = new VFile({ path: file, value: fs.readFileSync(file, 'utf8') });
  const content = withoutPositions(await processor.run(processor.parse(vfile), vfile));
  const data = vfile.data.matter;
  return { data: typeof data === 'object' && data !== null ? (data as Frontmatter) : {}, content };
}

function remarkMatter() {
  return (_tree: MdastRoot, file: VFile) => {
    matter(file);
  };
}

function remarkFill(fill: (text: string) => string) {
  return (tree: MdastRoot) => {
    visit(tree, (node) => {
      if (node.type === 'text') node.value = fill(node.value);
      if (node.type === 'link') node.url = fill(node.url);
    });
  };
}

/** The tree without where each node was in the markdown, which the page doesn't need. */
function withoutPositions(tree: Root): Root {
  return JSON.parse(JSON.stringify(tree, (key, value) => (key === 'position' ? undefined : value)));
}
