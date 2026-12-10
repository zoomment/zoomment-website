import { DonationCard } from "@/components/DonationCard";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./donate.module.css";

export default function Donate({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).donate;
  const donateOn = (name: string) => t.donateOn.replace("{name}", name);

  return (
    <div className="container page">
      <header className="page-head">
        <h1 className="display display--xl">
          {t.title.before} <mark>{t.title.mark}</mark>
          {t.title.after && ` ${t.title.after}`}
        </h1>
        <p>{t.intro}</p>
      </header>

      <div className={styles.grid}>
        <DonationCard
          name="GitHub"
          logo="/github-mark.svg"
          url="https://github.com/sponsors/zoomment"
          tint="panel--yellow"
          buttonLabel={donateOn("GitHub")}
        >
          {t.github}
        </DonationCard>
        <DonationCard
          name="Open Collective"
          logo="/opencollective-icon.svg"
          url="https://opencollective.com/zoomment"
          tint="panel--cyan"
          buttonLabel={donateOn("Open Collective")}
        >
          {t.openCollective}
        </DonationCard>
      </div>
    </div>
  );
}
