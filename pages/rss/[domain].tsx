import { Feed } from "feed";
import { TComment } from "@/types";
import { GetServerSideProps } from "next";
import { decodeEntities, safeHttpUrl } from "@/utils";

const generateRssFeed = async (posts: TComment[]) => {
  const feed = new Feed({
    title: "Zoomment.com",
    description: "Stay up to date with my latest content",
    id: "https://zoomment.com",
    link: "https://zoomment.com",
    language: "en",
    copyright: "",
    author: {
      name: "Zoomment.com",
      link: "https://zoomment.com",
    },
  });

  posts.forEach((post) => {
    // The feed library escapes text itself, so give it decoded plain text.
    // pageUrl is untrusted: only keep http(s) links.
    const link = safeHttpUrl(post.pageUrl) ?? "https://zoomment.com";
    feed.addItem({
      title: decodeEntities(post.author),
      id: post.pageId,
      link,
      description: decodeEntities(post.body),
      date: new Date(post.createdAt),
    });
  });

  return feed.rss2();
};

const Rss = () => {};

export const getServerSideProps: GetServerSideProps = async ({
  res,
  params,
}) => {
  const domain = typeof params?.domain === "string" ? params.domain : "";

  let rss: string;
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/comments?domain=${encodeURIComponent(domain)}`,
      { signal: AbortSignal.timeout(10000) }
    );
    if (!response.ok) {
      throw new Error(`Upstream responded with ${response.status}`);
    }
    const json = await response.json();
    const posts: TComment[] = Array.isArray(json?.comments) ? json.comments : [];
    rss = await generateRssFeed(posts);
  } catch (e) {
    console.error("RSS feed generation failed", e);
    res.statusCode = 502;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("Bad Gateway: could not load comments for this feed.");
    return { props: {} };
  }

  res.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
  res.write(rss);
  res.end();

  return { props: {} };
};

export default Rss;
