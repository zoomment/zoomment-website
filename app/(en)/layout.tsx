import SiteShell, { shellMetadata } from "@/components/SiteShell";

// Root layout for English, served without a prefix. The other languages use
// app/[lang]/layout.tsx.
export const metadata = shellMetadata("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
