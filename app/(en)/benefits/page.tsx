import Benefits from "@/views/Benefits";
import { getDictionary } from "@/i18n";
import { translatedPageMetadata } from "@/i18n/metadata";

export const metadata = translatedPageMetadata("en", "/benefits", getDictionary("en").benefits.meta);

export default function Page() {
  return <Benefits locale="en" />;
}
