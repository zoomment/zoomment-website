import Link from "next/link";

// The account area moved into the widget. Static hosts can't redirect on the
// server, so old /dashboard and /auth links get this page, which forwards home.
export default function Moved() {
  return (
    <div className="container page">
      <meta httpEquiv="refresh" content="0; url=/" />
      <h1 className="display display--lg">This page has moved</h1>
      <p style={{ marginTop: 16, fontSize: 18 }}>
        Site owners now manage comments from inside the widget.{" "}
        <Link href="/">Go to the homepage</Link>.
      </p>
    </div>
  );
}
