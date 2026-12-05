import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { deleteNotification } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All notices" };

export default async function AdminNotificationsPage() {
  await requirePermission("notifications.read");
  const rows = await prisma.notification.findMany({
    include: { user: { select: { name: true, email: true } } },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <p className="kicker">Notices</p>
      <h1>Notices across accounts</h1>
      {rows.map((row) => (
        <article className="panel" key={row.id} style={{ marginBottom: "0.7rem" }}>
          <h2>{row.title}</h2>
          <p>{row.body}</p>
          <p className="muted">
            {row.user.name} · {formatDayTime(row.createdAt)} · {row.read ? "Read" : "Unread"}
          </p>
          <form action={deleteNotification}>
            <input type="hidden" name="id" value={row.id} />
            <button className="btn" type="submit">
              Remove notice
            </button>
          </form>
        </article>
      ))}
      {rows.length === 0 ? <p>No notices have been filed.</p> : null}
    </div>
  );
}
