import type { ComponentProps } from 'react';
import { Fragment, jsx, jsxs } from 'react/jsx-runtime';
import { toJsxRuntime, type Components } from 'hast-util-to-jsx-runtime';
import type { Root } from 'hast';

type MarkdownProps = {
  className?: string;
  /** A tree from lib/markdown. */
  content: Root;
};

/** A link to another site opens in a new tab, like the hand-written links on the site do. */
function Link({ href, ...props }: ComponentProps<'a'>) {
  return href && /^https?:\/\//i.test(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
  ) : (
    <a href={href} {...props} />
  );
}

const components: Partial<Components> = { a: Link };

/** The body of a markdown file in data/. */
export default function Markdown({ className, content }: MarkdownProps) {
  return <div className={className}>{toJsxRuntime(content, { Fragment, jsx, jsxs, components })}</div>;
}
