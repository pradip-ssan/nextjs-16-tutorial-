// app/layout.js
import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <nav>
          <Link href="/">Home</Link> | <Link href="/about">About</Link> |{" "}
          <Link href="/blog">Blog</Link>
        </nav>

        <hr />
        {children}

        <h2> footer content</h2>
      </body>
    </html>
  );
}
