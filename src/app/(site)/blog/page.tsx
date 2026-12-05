import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

export const metadata = { title: "Journal" };

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <div className="wrap">
      <PageIntro
        kicker="Journal"
        title="Notes on keeping a date margin"
        lede="Short essays about what a start date is, how a gap is counted, and why the window stays an estimate."
      />
      <div className="card-grid">
        {posts.map((post) => (
          <article className="card" key={post.id}>
            <p className="kicker">{formatDay(post.publishedAt)}</p>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
            <p className="muted">{post.authorName}</p>
          </article>
        ))}
      </div>
      {posts.length === 0 ? <p>No journal notes are published yet.</p> : null}
    </div>
  );
}
