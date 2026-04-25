async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

import Link from "next/link";

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div>
     
      <h1>📝 Blog</h1>
      {posts.slice(0, 10).map((post) => (
        <div key={post.id}>
          <Link href={`/blog/${post.id}`}>{post.title}</Link>
        </div>
      ))}
    </div>
  );
}
