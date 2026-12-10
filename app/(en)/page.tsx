import Home from "@/views/Home";
import { getDictionary } from "@/i18n";
import { translatedPageMetadata } from "@/i18n/metadata";

export const metadata = translatedPageMetadata("en", "/", getDictionary("en").meta);

export default function Page() {
  return <Home locale="en" />;
}
