"use client";

import { useEffect } from "react";

// Replaces the root layout when it (or anything above a nested error
// boundary) throws, so it has to render its own <html> and <body>.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          minHeight: "100vh",
          margin: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          padding: 24,
          textAlign: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <h1 style={{ fontSize: 28, margin: 0 }}>Something went wrong.</h1>
        <p style={{ maxWidth: 420, lineHeight: 1.55, margin: 0 }}>
          An unexpected error occurred. Try again, or come back in a moment.
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <button type="button" onClick={reset}>
            Try again
          </button>
          {/* A plain link: the app's router may be what broke. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/">Go home</a>
        </div>
      </body>
    </html>
  );
}
