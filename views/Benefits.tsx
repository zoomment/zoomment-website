import Link from "next/link";
import { getDictionary, localePath, type Locale } from "@/i18n";
import styles from "./benefits.module.css";

// Grid layout for the items in dict.benefits.items, in the same order.
const LAYOUT: { span: number; tint?: string }[] = [
  { span: 4, tint: "panel--yellow" }, // Open source
  { span: 2 }, // Moderate in place
  { span: 2, tint: "panel--cyan" }, // Email alerts
  { span: 2 }, // RSS
  { span: 2, tint: "panel--magenta" }, // Fits your site
  { span: 3 }, // Reactions
  { span: 3, tint: "panel--yellow" }, // One snippet
  { span: 2, tint: "panel--cyan" }, // Page views
  { span: 4 }, // No account needed
];

export default function Benefits({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).benefits;

  return (
    <div className="container page">
      <header className="page-head">
        <h1 className="display display--xl">{t.title}</h1>
        <p>{t.intro}</p>
      </header>

      <div className={styles.grid}>
        {t.items.map((benefit, i) => {
          const { span, tint } = LAYOUT[i] ?? { span: 2 };
          return (
            <article
              key={i}
              className={`panel panel--plain ${tint ? `${tint} panel--corner` : ""} ${styles.item}`}
              style={{ gridColumn: `span ${span}` }}
            >
              <h2 className={styles.title}>{benefit.title}</h2>
              <p className={styles.body}>{benefit.body}</p>
            </article>
          );
        })}
      </div>

      <div className={`panel panel--ink ${styles.close}`}>
        <p className={styles.closeText}>{t.close}</p>
        <Link href={localePath(locale, "/")} className="btn-pop">
          {t.cta}
        </Link>
      </div>
    </div>
  );
}
