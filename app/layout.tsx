import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { openGraphImage } from "./shared-metadata";
import { body, display, lettering } from "./fonts";
import "normalize.css";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Zoomment: free, open-source comments for any website",
  description:
    "Add comments to a static site, blog or web app with one snippet. Readers don't need a GitHub account. No ads, no paid plans, open source.",
  other: {
    zoomment: "65e5027029aeb252fcaae656",
  },
  openGraph: {
    ...openGraphImage,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-mode="light"
      className={`${body.variable} ${display.variable} ${lettering.variable}`}
    >
      <head>
        {/* Static hosts like GitHub Pages can't send headers, so the policy
            ships in the page. frame-ancestors only works as a header (vercel.json). */}
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
      </head>
      <body>
        <Header />
        <main style={{ minHeight: "calc(100vh - 68px)" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
