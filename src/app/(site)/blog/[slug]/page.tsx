import Link from "next/link";
import { notFound } from "next/navigation";
import { Disclaimer } from "@/components/disclaimer";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

export const metadata = { title: "Journal note" };

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  return (
    <article className="wrap prose">
      <p className="kicker">
        {formatDay(post.publishedAt)} · {post.authorName}
      </p>
      <h1>{post.title}</h1>
      <p className="lede">{post.excerpt}</p>
      <Disclaimer />
      {post.content.split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
      <p>
        <Link href="/blog">Back to the journal</Link>
      </p>
    </article>
  );
}
