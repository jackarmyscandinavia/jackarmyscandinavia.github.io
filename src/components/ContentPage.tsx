import Image from 'next/image';
import cn from 'classnames';

import Markdown from '@/components/Markdown';
import type { ContentPage as ContentPageData } from '@/lib/pages';

import style from './ContentPage.module.scss';

type ContentPageProps = {
  page: ContentPageData;
};

/** A text page from data/pages/: heading, an optional image beside the text, then the markdown body. */
export default function ContentPage({ page }: ContentPageProps) {
  const { heading, image, content } = page;
  return (
    <article className={style.page}>
      <h1>{heading}</h1>
      {image && (
        <figure className={cn(style.figure, image.float === 'left' ? style.left : style.right)}>
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={`${image.width}px`} />
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      )}
      <Markdown content={content} />
    </article>
  );
}
