import Head from 'next/head';
import Image from 'next/image';
import cn from 'classnames';

import type Author from 'src/interfaces/author';
import { formatDate } from 'src/lib/date';

import style from 'src/styles/components/Post.module.scss';
import markdownStyles from 'src/styles/components/markdown-styles.module.scss';

type PostProps = {
  title: string;
  coverImage: string;
  date: string;
  author: Author;
  content: string;
  embeddedYouTube?: string;
  ogImageUrl: string;
};

const Post = ({ title, coverImage, date, author, content, ogImageUrl, embeddedYouTube }: PostProps) => {
  return (
    <article className={style.post}>
      <Head>
        <title>{`Jack Army Scandinavia | ${title}`}</title>
        <meta property="og:image" content={ogImageUrl} />
      </Head>
      <h1 className={style.title}>{title}</h1>
      <div className={style.meta}>
        {formatDate(date)}, {author.name}
      </div>
      {/* Cover images vary in shape: width/height only reserve a 16:9 box; CSS keeps the real ratio. */}
      <Image
        className={style.image}
        src={coverImage}
        alt=""
        width={1024}
        height={576}
        sizes="(min-width: 64rem) 62rem, 100vw"
        preload
      />
      <div className={cn(style.content, markdownStyles.markdown)} dangerouslySetInnerHTML={{ __html: content }} />
      {embeddedYouTube && (
        <iframe
          className={style.embedded}
          src={embeddedYouTube}
          title={`Video: ${title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      )}
    </article>
  );
};

export default Post;
