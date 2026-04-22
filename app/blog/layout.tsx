import Link from "next/link";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="blog-layout">
      <nav>
        <Link href="/blog/1"> first blog</Link>
      </nav>
      {children}
    </div>
  );
}
