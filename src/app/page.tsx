import PostPreview from '@/components/PostPreview';
import { getAllPostMeta } from '@/lib/posts';

import style from './page.module.scss';

export default function HomePage() {
  const posts = getAllPostMeta();
  return (
    <div className={style.index}>
      <h1 className="visually-hidden">Nyheter</h1>
      {posts.map((post) => (
        <PostPreview className={style.postPrev} key={post.slug} post={post} />
      ))}
    </div>
  );
}
