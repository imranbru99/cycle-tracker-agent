import { notFound } from "next/navigation";
import { ErrorNote, SavedNote } from "@/components/bits";
import { PostForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { errorText, one } from "@/lib/format";
import { deletePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <div>
      <p className="kicker">Journal</p>
      <h1>{post.title}</h1>
      <SavedNote flag={one(query.saved)} text="Post saved." />
      <ErrorNote text={errorText(one(query.error))} />
      <PostForm
        post={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          authorName: post.authorName,
          published: post.published,
        }}
      />
      <form className="panel" action={deletePost} style={{ marginTop: "1rem" }}>
        <input type="hidden" name="id" value={post.id} />
        <label>
          <span>
            <input type="checkbox" name="confirm" /> Remove this post
          </span>
        </label>
        <button className="btn" type="submit">
          Delete post
        </button>
      </form>
    </div>
  );
}
