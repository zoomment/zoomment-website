import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell, { shellMetadata } from "@/components/SiteShell";
import { isLocale, prefixedLocales } from "@/i18n";

// Root layout for every language except English: /hy, /ru/benefits and so on.
// Only these languages are built; any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? shellMetadata(lang) : {};
}

export default async function LocaleLayout({
  params,
  children,
}: Props & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <SiteShell locale={lang}>{children}</SiteShell>;
}
