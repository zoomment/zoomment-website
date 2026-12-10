import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { openGraphImage } from "./shared-metadata";
import { body, display, lettering } from "./fonts";
import "normalize.css";
import "./globals.css";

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
      <body>
        <Header />
        <main style={{ minHeight: "calc(100vh - 68px)" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
