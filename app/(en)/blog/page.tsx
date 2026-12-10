import { getAllPosts } from '@/utils/blogApi';
import { Metadata } from 'next';
import { openGraphBase } from '@/app/shared-metadata';
import Link from 'next/link';
import dayjs from 'dayjs';
import styles from './blog.module.css';

const title = 'Blog | Zoomment';
const description =
  'Guides for adding Zoomment comments to Jekyll, Hugo, React and Adobe Muse sites, plus every widget option explained.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog' },
  openGraph: { ...openGraphBase, title, description, url: '/blog' },
};

export default async function Blog() {
  const posts = getAllPosts();

  return (
    <>
      <header className="page-head">
        <h1 className="display display--xl">Blog</h1>
        <p>
          Setup guides for popular site builders, and a reference for every
          widget option.
        </p>
      </header>
      <ol className={styles.list}>
        {posts.map((post) => (
          <li key={post.slug} className={styles.item}>
            <time className={styles.date} dateTime={post.date}>
              {dayjs(post.date).format('DD MMM YYYY')}
            </time>
            <div>
              <h2 className={styles.title}>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className={styles.excerpt}>{post.excerpt}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
