import Link from 'next/link';
import Image from 'next/image';
import cn from 'classnames';

import { formatDate } from '@/lib/date';
import type { PostMeta } from '@/lib/posts';

import style from './PostPreview.module.scss';

type PostPreviewProps = {
  className?: string;
  post: PostMeta;
};

export default function PostPreview({ className, post }: PostPreviewProps) {
  const { title, coverImage, date, excerpt, author, slug } = post;
  const href = `/posts/${slug}`;
  return (
    <article className={cn(className, style.postPreview)}>
      {/* Same target as the title link: keep it out of the tab order and the accessibility tree. */}
      <Link className={style.imageLink} href={href} tabIndex={-1} aria-hidden="true">
        <Image
          className={style.image}
          src={coverImage.src}
          width={360}
          height={270}
          alt=""
          sizes={'(min-width: 64rem) 25rem, (min-width: 40rem) 40vw, 100vw'}
        />
      </Link>
      <h2 className={style.title}>
        <Link href={href}>{title}</Link>
      </h2>
      <span className={style.meta}>
        {formatDate(date)}, {author.name}
      </span>
      <p className={style.excerpt}>{excerpt}</p>
    </article>
  );
}
