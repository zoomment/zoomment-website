import Link from "next/link";
import Example from "@/components/Example";
import { Widget } from "@/components/Widget";
import { getDictionary, localePath, type Locale } from "@/i18n";
import styles from "./home.module.css";

const GUIDES = [
  { slug: "step-by-step-integrate-comments-jekyll-blog", name: "Jekyll" },
  { slug: "step-by-step-integrate-comments-hugo-blog", name: "Hugo" },
  { slug: "step-by-step-integrate-comments-reactjs", name: "React" },
  { slug: "step-by-step-integrate-comments-adobe-muse", name: "Adobe Muse" },
];

export default function Home({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home;

  return (
    <div className={`container ${styles.home}`}>
      <section className={styles.masthead}>
        <h1 className={`display display--xl ${styles.headline}`}>
          <span className={styles.line}>{t.headline.line}</span>{" "}
          <mark>{t.headline.mark}</mark>
        </h1>
        <p className={styles.promise}>
          {t.promise}{" "}
          <a href="#try-it" className={styles.jump}>
            {t.tryIt}
          </a>
        </p>
      </section>

      <section className={`strip ${styles.strip}`} aria-label={t.howItWorks}>
        <div className={`panel panel--magenta ${styles.p1}`}>
          <span className="caption">{t.step1}</span>
          <div className={styles.page} aria-hidden="true">
            <div className={styles.pageBar}>
              <i />
              <i />
              <i />
              <span>yourblog.dev</span>
            </div>
            <div className={styles.pageBody}>
              <b className={styles.lineTitle} />
              <b />
              <b />
              <b style={{ width: "82%" }} />
              <b />
              <b style={{ width: "64%" }} />
              <div className={styles.dropZone}>{t.commentsGoHere}</div>
            </div>
          </div>
        </div>

        <div className={`panel ${styles.p2}`}>
          <span className="caption">{t.step2}</span>
          <Example lng={locale} theme="light" labels={dict.snippet} />
          <p className={styles.hint}>
            {t.hint}
          </p>
        </div>

        <div className={`panel panel--yellow ${styles.p3}`}>
          <span className="caption">{t.step3}</span>
          <div className={styles.balloons}>
            <span className={`balloon pop-in ${styles.b1}`}>
              {t.balloons[0]}
            </span>
            <span className={`balloon balloon--right pop-in ${styles.b2}`}>
              ❤️ 💡 😀
            </span>
            <span className={`balloon pop-in ${styles.b3}`}>
              {t.balloons[1]}
            </span>
          </div>
          <p className={styles.sample}>{t.sample}</p>
        </div>
      </section>

      <svg
        className={styles.tail}
        viewBox="0 0 1000 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M830 0 C 820 70, 560 40, 500 120"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray="2 12"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <section id="try-it" className={styles.live} aria-labelledby="live-title">
        <div className={styles.liveHead}>
          <h2 id="live-title" className="caption caption--inline">
            {t.liveTitle}
          </h2>
          <p className={styles.liveIntro}>
            {t.liveIntro}
          </p>
        </div>
        <div className={styles.screen}>
          <div className={styles.screenBar}>
            <i />
            <i />
            <i />
            <span>zoomment.com</span>
            <b className={styles.onAir}>{t.onAir}</b>
          </div>
          <div className={styles.screenBody}>
            <Widget language={locale} loadingLabel={dict.widget.loading} />
          </div>
        </div>
      </section>

      <p className={`caption caption--inline ${styles.meanwhile}`}>
        {t.meanwhile}
      </p>

      <section className={styles.why} aria-label={t.whyLabel}>
        <div className={`panel panel--plain panel--yellow panel--corner ${styles.free}`}>
          <p className="display display--lg">{t.free.title}</p>
          <p className={styles.copy}>
            {t.free.body}
          </p>
          <Link href={localePath(locale, "/donate")} className="btn-pop btn-pop--ghost btn-pop--sm">
            {t.free.link}
          </Link>
        </div>

        <div className={`panel ${styles.open}`}>
          <span className="caption">{t.open.caption}</span>
          <span className={`balloon ${styles.openBalloon}`}>
            {t.open.balloon}
          </span>
          <p className={styles.copy}>
            {t.open.body}
          </p>
          <Link href="https://github.com/zoomment" target="_blank" rel="noopener">
            github.com/zoomment
          </Link>
        </div>

        <div className={`panel panel--cyan panel--corner ${styles.login}`}>
          <span className="caption">{t.login.caption}</span>
          <span className={`balloon balloon--right ${styles.loginBalloon}`}>
            {t.login.balloon}
          </span>
          <p className={styles.copy}>
            {t.login.body}
          </p>
        </div>

        <div className={`panel panel--ink ${styles.extras}`}>
          <span className="caption">{t.extras.caption}</span>
          <ul className={styles.extrasList}>
            {t.extras.items.map((item) => (
              <li key={item.label}>
                <span className={styles.extrasWord}>{item.word}</span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`panel panel--plain ${styles.guides}`}>
          <h2 className="display display--md">{t.guides.title}</h2>
          <p className={styles.copy}>
            {t.guides.body}
          </p>
          <ul className={styles.guideList}>
            {GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/blog/${guide.slug}`} hrefLang="en">
                  {guide.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/blog/guide-zoomment-widget-configuration" hrefLang="en">
                {t.guides.all}
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
