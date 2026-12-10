import Donate from "@/views/Donate";
import { getDictionary } from "@/i18n";
import { translatedPageMetadata } from "@/i18n/metadata";

export const metadata = translatedPageMetadata("en", "/donate", getDictionary("en").donate.meta);

export default function Page() {
  return <Donate locale="en" />;
}
