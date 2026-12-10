import { Metadata } from 'next';
import { DonationCard } from '@/components/DonationCard';
import styles from './donate.module.css';

export const metadata: Metadata = {
  title: 'Donate | Zoomment',
  description:
    'Zoomment has no ads and no paid plans. Donations through GitHub Sponsors and Open Collective pay for its servers and development.',
};

const Donate = () => {
  return (
    <div className="container page">
      <header className="page-head">
        <h1 className="display display--xl">
          Donate <mark>today</mark>
        </h1>
        <p>
          Zoomment has no ads and no paid plans, so donations are what pay for
          the servers, the email sending and the time spent on new features.
          If it&apos;s useful on your site, chipping in keeps it running.
        </p>
      </header>

      <div className={styles.grid}>
        <DonationCard
          name="GitHub"
          logo="/github-mark.svg"
          url="https://github.com/sponsors/zoomment"
          tint="panel--yellow"
        >
          Sponsor monthly or once from your GitHub account. It&apos;s the
          easiest option if you already have one.
        </DonationCard>
        <DonationCard
          name="Open Collective"
          logo="/opencollective-icon.svg"
          url="https://opencollective.com/zoomment"
          tint="panel--cyan"
        >
          Pay by card without a GitHub account. Every donation and every
          expense is listed publicly, so you can see where the money goes.
        </DonationCard>
      </div>
    </div>
  );
};

export default Donate;
