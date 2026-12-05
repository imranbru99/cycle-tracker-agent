import { PostForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New post" };

export default async function NewPostPage() {
  await requirePermission("blog.write");
  return (
    <div>
      <p className="kicker">Journal</p>
      <h1>Write a post</h1>
      <p className="muted">Keep the disclaimer in view. Do not describe treatment or fertility.</p>
      <PostForm />
    </div>
  );
}
