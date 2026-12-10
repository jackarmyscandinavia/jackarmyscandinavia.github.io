import Link from 'next/link';
import Image from 'next/image';
import cn from 'classnames';

import type Author from 'src/interfaces/author';
import { formatDate } from 'src/lib/date';

import style from 'src/styles/components/PostPreview.module.scss';

type Props = {
  className?: string;
  title: string;
  coverImage: string;
  date: string;
  excerpt: string;
  author: Author;
  slug: string;
};

const PostPreview = ({ className, title, coverImage, date, excerpt, author, slug }: Props) => {
  return (
    <article className={cn(className, style.postPreview)}>
      {/* Same target as the title link: keep it out of the tab order and the accessibility tree. */}
      <Link className={style.imageLink} as={`/posts/${slug}`} href="/posts/[slug]" tabIndex={-1} aria-hidden="true">
        <Image
          className={style.image}
          src={coverImage}
          width={360}
          height={270}
          alt=""
          sizes={'(min-width: 64rem) 25rem, (min-width: 40rem) 40vw, 100vw'}
        />
      </Link>
      <h2 className={style.title}>
        <Link as={`/posts/${slug}`} href="/posts/[slug]">
          {title}
        </Link>
      </h2>
      <span className={style.meta}>
        {formatDate(date)}, {author.name}
      </span>
      <p className={style.excerpt}>{excerpt}</p>
    </article>
  );
};

export default PostPreview;
