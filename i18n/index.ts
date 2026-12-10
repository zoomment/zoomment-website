import type { Locale } from './config';
import type { Dictionary } from './dictionaries/en';
import en from './dictionaries/en';
import hy from './dictionaries/hy';
import ru from './dictionaries/ru';
import zh from './dictionaries/zh';
import es from './dictionaries/es';
import ar from './dictionaries/ar';

export * from './config';
export type { Dictionary };

// Imported eagerly: the site is built ahead of time and only server components
// read these, so none of them reaches the browser bundle.
const dictionaries: Record<Locale, Dictionary> = { en, hy, ru, zh, es, ar };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
