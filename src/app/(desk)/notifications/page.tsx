import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { markAllNotifications, markNotification } from "@/server/account-actions";
import { dismissOwnNotice } from "@/server/admin-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NotificationsPage() {
  const user = await requireUser();
  const rows = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <PageIntro
        kicker="Notices"
        title="When an estimate is filed"
        lede="A notice repeats the estimate sentence. It is still an estimate, not a diagnosis."
      />
      {rows.some((row) => !row.read) ? (
        <form action={markAllNotifications}>
          <button className="btn btn-ghost" type="submit">
            Mark all read
          </button>
        </form>
      ) : null}
      {rows.length === 0 ? <p>No notices yet. One is created when a filed estimate changes and notices are turned on.</p> : null}
      {rows.map((row) => (
        <article className="panel" key={row.id} style={{ marginTop: "0.7rem" }}>
          <h2>{row.title}</h2>
          <p>{row.body}</p>
          <p className="muted">
            {formatDayTime(row.createdAt)} · {row.read ? "Read" : "Unread"}
          </p>
          <div className="row-actions">
            {row.read ? null : (
              <form action={markNotification}>
                <input type="hidden" name="id" value={row.id} />
                <button className="btn btn-ghost" type="submit">
                  Mark read
                </button>
              </form>
            )}
            <form action={dismissOwnNotice}>
              <input type="hidden" name="id" value={row.id} />
              <button className="btn" type="submit">
                Dismiss
              </button>
            </form>
          </div>
        </article>
      ))}
    </div>
  );
}
