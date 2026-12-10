import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

// The site has two root layouts (app/(en) and app/[lang]), so the 404 page
// can't borrow one: it renders the shell itself. English, since an unknown URL
// doesn't say which language the visitor wanted.
export const metadata: Metadata = {
  // Next adds robots noindex to this page itself.
  title: "Page not found | Zoomment",
};

export default function GlobalNotFound() {
  return (
    <SiteShell locale="en">
      <div className="container page">
        <h1 className="display display--lg">Page not found</h1>
        <p style={{ marginTop: 16, fontSize: 18 }}>
          There&apos;s nothing at this address. <Link href="/">Go to the homepage</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
