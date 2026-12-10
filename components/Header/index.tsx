'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
// Not '@/i18n': that would bundle every dictionary into the client.
import { localePath, splitPath, type Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/en';
import LanguageSwitcher from './LanguageSwitcher';
import styles from './Header.module.css';

const Header = ({ locale, labels }: { locale: Locale; labels: Dictionary['nav'] }) => {
  // The path without its language prefix, to mark the current page.
  const [, pathname] = splitPath(usePathname() ?? '/');

  const links = [
    { href: localePath(locale, '/benefits'), match: '/benefits', label: labels.benefits },
    // The blog is in English only.
    { href: '/blog', match: '/blog', label: labels.blog },
    { href: 'https://github.com/zoomment', label: labels.github, external: true },
  ];

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href={localePath(locale, '/')} className={styles.brand} aria-label={labels.home}>
          <Image priority alt="" width={37} height={32} src="/logo.svg" />
          <span className={styles.wordmark}>Zoomment</span>
          <span className={styles.beta}>Beta</span>
        </Link>
        <nav className={styles.nav} aria-label={labels.main}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.link}
              aria-current={link.match && pathname.startsWith(link.match) ? 'page' : undefined}
              {...(link.external ? { target: '_blank', rel: 'noopener' } : {})}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <LanguageSwitcher locale={locale} label={labels.language} />
        <Link
          href={localePath(locale, '/donate')}
          className={styles.donate}
          aria-current={pathname.startsWith('/donate') ? 'page' : undefined}
        >
          {labels.donate}
        </Link>
      </div>
    </header>
  );
};

export default Header;
