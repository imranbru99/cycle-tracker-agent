import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { deleteMessage } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Message" };

export default async function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <div>
      <p className="kicker">{formatDayTime(message.createdAt)}</p>
      <h1>{message.subject}</h1>
      <p>
        {message.name} · {message.email}
      </p>
      <section className="panel">
        <p>{message.message}</p>
      </section>
      <form action={deleteMessage}>
        <input type="hidden" name="id" value={message.id} />
        <button className="btn" type="submit">
          Remove message
        </button>
      </form>
    </div>
  );
}
