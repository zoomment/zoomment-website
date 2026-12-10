import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Benefits from "@/views/Benefits";
import { getDictionary, isLocale } from "@/i18n";
import { translatedPageMetadata } from "@/i18n/metadata";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return translatedPageMetadata(lang, "/benefits", getDictionary(lang).benefits.meta);
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <Benefits locale={lang} />;
}
