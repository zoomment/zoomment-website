import { Post } from '@/types';
import fs from 'fs';
import matter from 'gray-matter';
import { join } from 'path';
import dayjs from 'dayjs';

const postsDirectory = join(process.cwd(), '_posts');

const SLUG_PATTERN = /^[a-z0-9-]+$/;

export const isPublished = (post: Pick<Post, 'date'>) =>
  dayjs(post.date).isBefore();

export function getPostSlugs() {
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''))
    .filter((slug) => SLUG_PATTERN.test(slug));
}

// Returns null for unknown or malformed slugs so callers can notFound().
export function getPostBySlug(slug: string): Post | null {
  const realSlug = slug.replace(/\.md$/, '');
  if (!SLUG_PATTERN.test(realSlug)) return null;

  const fullPath = join(postsDirectory, `${realSlug}.md`);

  let fileContents: string;
  try {
    fileContents = fs.readFileSync(fullPath, 'utf8');
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return null;
    throw e;
  }

  const { data, content } = matter(fileContents);

  return { ...data, slug: realSlug, content } as Post;
}

export function getAllPosts(): Post[] {
  return getPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null && isPublished(post))
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1));
}

// Published post by slug; drafts and future-dated posts are treated as missing.
export function getPublishedPostBySlug(slug: string): Post | null {
  const post = getPostBySlug(slug);
  return post && isPublished(post) ? post : null;
}
