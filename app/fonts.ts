import {
  Archivo,
  Bowlby_One,
  Google_Sans,
  Lalezar,
  Neucha,
  Noto_Sans_Armenian,
  Noto_Sans_SC,
  Patrick_Hand,
  Russo_One,
  Rubik,
} from "next/font/google";
import type { Locale } from "@/i18n";

// The Latin set is on every page. globals.css maps --font-display,
// --font-lettering and --font-body to it by default.

// Poster caps for headlines and sound effects. Also the wordmark in every language.
export const display = Bowlby_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-brand",
});

// Hand-lettered balloon and caption text.
export const lettering = Patrick_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lettering-latin",
});

// Body and UI text.
export const body = Archivo({
  subsets: ["latin"],
  variable: "--font-body-latin",
});

// The Latin fonts have no Cyrillic, Armenian, Arabic or Chinese letters. These
// stand in for them on the pages in those languages. Their classes set the
// --font-* variables on <html> directly, which beats the defaults. None of them
// is preloaded: a file is only fetched on a page that uses it.

const cyrillicDisplay = Russo_One({
  weight: "400",
  subsets: ["cyrillic"],
  variable: "--font-display",
  preload: false,
});

const cyrillicLettering = Neucha({
  weight: "400",
  subsets: ["cyrillic"],
  variable: "--font-lettering",
  preload: false,
});

const rubikBody = Rubik({
  subsets: ["cyrillic", "arabic"],
  variable: "--font-body",
  preload: false,
});

const arabicDisplay = Lalezar({
  weight: "400",
  subsets: ["arabic"],
  variable: "--font-display",
  preload: false,
});

const arabicLettering = Rubik({
  subsets: ["arabic"],
  variable: "--font-lettering",
  preload: false,
});

// Only the black weight, so headlines stay heavy even though they ask for 400.
const armenianDisplay = Noto_Sans_Armenian({
  weight: "900",
  subsets: ["armenian"],
  variable: "--font-display",
  preload: false,
});

// Armenian body and balloon text. Without it the Armenian letters fell back to
// whatever the system had, next to Latin letters in Archivo.
const armenianBody = Google_Sans({
  subsets: ["armenian"],
  variable: "--font-body",
  preload: false,
  // Next has no fallback metrics for Google Sans.
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});

const armenianLettering = Google_Sans({
  subsets: ["armenian"],
  variable: "--font-lettering",
  preload: false,
  // Next has no fallback metrics for Google Sans.
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});

const chineseDisplay = Noto_Sans_SC({
  weight: "900",
  variable: "--font-display",
  preload: false,
});

const scriptFonts: Partial<Record<Locale, { variable: string }[]>> = {
  ru: [cyrillicDisplay, cyrillicLettering, rubikBody],
  ar: [arabicDisplay, arabicLettering, rubikBody],
  hy: [armenianDisplay, armenianLettering, armenianBody],
  zh: [chineseDisplay],
};

/** Class names for <html>: the Latin set plus the stand-ins `locale` needs. */
export const fontClassNames = (locale: Locale) =>
  [display, lettering, body, ...(scriptFonts[locale] ?? [])]
    .map((font) => font.variable)
    .join(" ");
