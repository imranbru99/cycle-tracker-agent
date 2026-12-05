import Link from "next/link";
import { SavedNote } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime, one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Messages" };

export default async function ContactsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("messages.read");
  const query = await searchParams;
  const rows = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <p className="kicker">Messages</p>
      <h1>Contact inbox</h1>
      <SavedNote flag={one(query.saved)} text="Inbox updated." />
      <table className="margin-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>From</th>
            <th>When</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <Link href={`/admin/contacts/${row.id}`}>{row.subject}</Link>
              </td>
              <td>
                {row.name}
                <div className="muted">{row.email}</div>
              </td>
              <td>{formatDayTime(row.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 ? <p>No messages yet.</p> : null}
    </div>
  );
}
