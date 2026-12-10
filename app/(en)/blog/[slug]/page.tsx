import { getAllPosts, getPublishedPostBySlug } from "@/utils/blogApi";
import { Metadata } from "next";
import { openGraphBase } from "@/app/shared-metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import markdownToHtml from "@/utils/markdownToHtml";
import { Widget } from "@/components/Widget";
import dayjs from "dayjs";
import styles from "./post.module.css";

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

// Only the posts known at build time exist; anything else is a 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedPostBySlug(slug);

  if (!post) {
    return notFound();
  }

  const title = `${post.title} | Zoomment Blog`;
  const url = `/blog/${post.slug}`;

  return {
    title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      ...openGraphBase,
      type: "article",
      title,
      description: post.excerpt,
      url,
      publishedTime: new Date(post.date).toISOString(),
    },
  };
}

export async function generateStaticParams() {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function Post({ params }: Params) {
  const { slug } = await params;
  const post = getPublishedPostBySlug(slug);

  if (!post) {
    return notFound();
  }

  const content = await markdownToHtml(post.content || "");

  return (
    <article className={styles.post}>
      <Link href="/blog" className={styles.back}>
        ← All posts
      </Link>
      <h1 className={styles.title}>{post.title}</h1>
      <time className={styles.date} dateTime={post.date}>
        {dayjs(post.date).format("DD MMM YYYY")}
      </time>
      <div className="prose" dangerouslySetInnerHTML={{ __html: content }} />
      <section className={`panel ${styles.comments}`} aria-label="Comments">
        <span className="caption">Talk back</span>
        <Widget />
      </section>
    </article>
  );
}
