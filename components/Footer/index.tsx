import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import styles from "./Footer.module.css";

const Footer = ({ locale, labels }: { locale: Locale; labels: Dictionary["footer"] }) => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={`panel panel--plain panel--ink ${styles.end}`}>
          <p className={`display display--md ${styles.endLine}`}>{labels.endLine}</p>
          <p className={styles.endNote}>{labels.endNote}</p>
          <Link href={localePath(locale, "/donate")} className="btn-pop btn-pop--ghost btn-pop--sm">
            {labels.chipIn}
          </Link>
          <p className={styles.author}>
            {labels.madeBy}{" "}
            <a href="https://tigransimonyan.com" target="_blank" rel="author noopener">
              Tigran Simonyan
            </a>
          </p>
        </div>
        <nav className={`panel panel--plain ${styles.links}`} aria-label={labels.label}>
          <div>
            <h2 className={styles.heading}>{labels.zoomment}</h2>
            <Link href={localePath(locale, "/benefits")}>{labels.benefits}</Link>
            <Link href={localePath(locale, "/donate")}>{labels.donate}</Link>
            <Link href="https://www.producthunt.com/posts/zoomment" target="_blank" rel="noopener">
              {labels.productHunt}
            </Link>
            {/* The privacy policy and the blog are in English only. */}
            <Link href="/privacy-policy" hrefLang="en">{labels.privacy}</Link>
          </div>
          <div>
            <h2 className={styles.heading}>{labels.resources}</h2>
            <Link href="/blog" hrefLang="en">{labels.blog}</Link>
            <Link href="/blog/guide-zoomment-widget-configuration" hrefLang="en">
              {labels.widgetOptions}
            </Link>
            <Link href="https://github.com/zoomment" target="_blank" rel="noopener">
              {labels.sourceCode}
            </Link>
          </div>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
