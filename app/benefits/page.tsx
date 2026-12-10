import Link from "next/link";
import styles from "./benefits.module.css";

export const metadata = {
  title: "What Zoomment does | Zoomment",
  description:
    "Comments, replies, emoji reactions, page views, email alerts and an RSS feed, from one free, open-source snippet. Moderate right inside the widget.",
};

const BENEFITS: { title: string; body: string; span: number; tint?: string }[] = [
  {
    title: "🙌 Open source",
    span: 4,
    tint: "panel--yellow",
    body: "All of Zoomment is on GitHub: the widget, the server and this website. You can read how your readers' data is handled, send a fix, or run your own copy with Node.js and MongoDB if you'd rather keep everything on your own server.",
  },
  {
    title: "🛠️ Moderate in place",
    span: 2,
    body: "Sign in on your own site and connect it once. From then on, a Dashboard button in the widget lists your pages and comments. Search them and delete anything that shouldn't be there.",
  },
  {
    title: "🔔 Email alerts",
    span: 2,
    tint: "panel--cyan",
    body: "Once your site is connected, you get an email whenever someone comments. Comments you write yourself don't trigger one.",
  },
  {
    title: "📠 RSS for comments",
    span: 2,
    body: "Every connected site gets an RSS feed of its latest comments. Follow it in your feed reader instead of checking each post.",
  },
  {
    title: "⚙️ Fits your site",
    span: 2,
    tint: "panel--magenta",
    body: "Pick a light, dark or black theme and one of seven languages: English, Armenian, Western Armenian, Russian, Chinese, Spanish or Arabic. Arabic switches the widget to right-to-left.",
  },
  {
    title: "👍 Reactions",
    span: 3,
    body: "Readers can react to the whole page with one click. You choose the emoji, any set you like, or leave the list empty to turn reactions off. Comments also get upvotes and downvotes.",
  },
  {
    title: "📋 One snippet",
    span: 3,
    tint: "panel--yellow",
    body: "Installing Zoomment means pasting a div and a script tag into your template. If your site lets you add HTML, it can have comments. No build step, no plugin, no backend to run.",
  },
  {
    title: "👁️ Page views",
    span: 2,
    tint: "panel--cyan",
    body: "Add data-visitors=\"true\" and the widget shows how many people have read the page. Each browser counts once.",
  },
  {
    title: "💬 No account needed",
    span: 4,
    body: "Readers comment with just a name and an email. The email isn't shown to anyone else. They can reply to each other, and if they want, sign in with a 6-digit code from their inbox to get a Verified badge. No password, no GitHub, no social login.",
  },
];

export default function Benefits() {
  return (
    <div className="container page">
      <header className="page-head">
        <h1 className="display display--xl">Benefits</h1>
        <p>
          Everything below comes with the same free snippet. There&apos;s
          no paid plan with extra features.
        </p>
      </header>

      <div className={styles.grid}>
        {BENEFITS.map((benefit) => (
          <article
            key={benefit.title}
            className={`panel panel--plain ${benefit.tint ? `${benefit.tint} panel--corner` : ""} ${styles.item}`}
            style={{ gridColumn: `span ${benefit.span}` }}
          >
            <h2 className={styles.title}>{benefit.title}</h2>
            <p className={styles.body}>{benefit.body}</p>
          </article>
        ))}
      </div>

      <div className={`panel panel--ink ${styles.close}`}>
        <p className={styles.closeText}>
          Want to see it before you install it? The homepage runs the real
          widget. Leave a comment there and look around.
        </p>
        <Link href="/" className="btn-pop">
          Get the snippet
        </Link>
      </div>
    </div>
  );
}
