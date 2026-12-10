import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { openGraphBase } from "@/app/shared-metadata";
import { fontClassNames } from "@/app/fonts";
import { dir, getDictionary, htmlLang, ogLocale, type Locale } from "@/i18n";
import "normalize.css";
import "@/app/globals.css";

// The <html> and <body> of every page. There are two root layouts, app/(en)
// for English at the root and app/[lang] for the prefixed languages, and both
// render this.

// Development only: React needs eval() for its debugging tools, hot reload
// talks over websockets, and the widget may call a local API. Production
// builds get none of these.
const isDev = process.env.NODE_ENV === "development";
const devApiOrigin = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_API_URL ?? "").origin;
  } catch {
    return "";
  }
})();

const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://cdn.zoomment.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' https://api.zoomment.com${isDev ? ` ws: wss:${devApiOrigin ? ` ${devApiOrigin}` : ""}` : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export const shellMetadata = (locale: Locale): Metadata => {
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL("https://zoomment.com"),
    title: dict.meta.title,
    description: dict.meta.description,
    other: {
      zoomment: "65e5027029aeb252fcaae656",
    },
    openGraph: {
      ...openGraphBase,
      locale: ogLocale[locale],
    },
  };
};

export default function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const dict = getDictionary(locale);

  return (
    <html
      lang={htmlLang[locale]}
      dir={dir(locale)}
      data-mode="light"
      className={fontClassNames(locale)}
    >
      {/* A root layout, rendered from app/(en) and app/[lang], not a pages/ document. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Static hosts like GitHub Pages can't send headers, so the policy
            ships in the page. frame-ancestors only works as a header (vercel.json). */}
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
      </head>
      <body>
        <Header locale={locale} labels={dict.nav} />
        <main style={{ minHeight: "calc(100vh - 68px)" }}>{children}</main>
        <Footer locale={locale} labels={dict.footer} />
      </body>
    </html>
  );
}
