import Image from 'next/image';
import cn from 'classnames';

import { formatDate } from '@/lib/date';
import type { PostData } from '@/lib/posts';
import Markdown from '@/components/Markdown';

import style from './Post.module.scss';
import markdownStyles from './markdown.module.scss';

type PostProps = {
  post: PostData;
};

export default function Post({ post }: PostProps) {
  const { title, coverImage, date, author, content, embeddedYouTube } = post;
  return (
    <article className={style.post}>
      <h1 className={style.title}>{title}</h1>
      <div className={style.meta}>
        {formatDate(date)}, {author.name}
      </div>
      {/* The image's real size, read when the site is built: the browser reserves a box of the right shape. */}
      <Image
        className={style.image}
        src={coverImage.src}
        alt=""
        width={coverImage.width}
        height={coverImage.height}
        sizes="(min-width: 64rem) 62rem, 100vw"
        preload
      />
      <Markdown className={cn(style.content, markdownStyles.markdown)} content={content} />
      {embeddedYouTube && (
        <iframe
          className={style.embedded}
          src={embeddedYouTube}
          title={`Video: ${title}`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      )}
    </article>
  );
}
