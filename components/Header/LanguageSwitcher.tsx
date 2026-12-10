'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import {
  localeNames,
  localePath,
  locales,
  splitPath,
  translatedPaths,
  htmlLang,
  type Locale,
} from '@/i18n/config';
import styles from './Header.module.css';

// Plain links, not next/link: each language has its own root layout, so
// switching is a full page load either way.
export default function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const [, path] = splitPath(usePathname() ?? '/');
  const ref = useRef<HTMLDetailsElement>(null);

  // Pages that aren't translated (the blog, the privacy policy) switch to
  // that language's homepage.
  const isTranslated = (translatedPaths as readonly string[]).includes(path);
  const target = (l: Locale) => localePath(l, isTranslated ? path : '/');

  // Close on a click outside or on Escape.
  useEffect(() => {
    const details = ref.current;
    if (!details) return;
    const onClick = (event: MouseEvent) => {
      if (!details.contains(event.target as Node)) details.open = false;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && details.open) {
        details.open = false;
        details.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <details ref={ref} className={styles.lang}>
      <summary className={styles.langButton} aria-label={`${label}: ${localeNames[locale]}`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        <span className={styles.langCode}>{locale.toUpperCase()}</span>
      </summary>
      <ul className={styles.langMenu}>
        {locales.map((l) => (
          <li key={l}>
            <a
              href={target(l)}
              lang={htmlLang[l]}
              hrefLang={htmlLang[l]}
              aria-current={l === locale ? 'true' : undefined}
            >
              {localeNames[l]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
