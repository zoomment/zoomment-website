import { ReactNode } from "react";
import type { Metadata } from "next";
import AntdProvider from "@/components/AntdProvider";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <AntdProvider>{children}</AntdProvider>;
}
