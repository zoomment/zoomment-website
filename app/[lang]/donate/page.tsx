import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Donate from "@/views/Donate";
import { getDictionary, isLocale } from "@/i18n";
import { translatedPageMetadata } from "@/i18n/metadata";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return translatedPageMetadata(lang, "/donate", getDictionary(lang).donate.meta);
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <Donate locale={lang} />;
}
