import Link from "next/link";
import { SavedNote } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Accounts" };

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("users.read");
  const query = await searchParams;
  const users = await prisma.user.findMany({
    include: { role: true, _count: { select: { starts: true } } },
    orderBy: { name: "asc" },
  });
  return (
    <div>
      <p className="kicker">Accounts</p>
      <h1>People on this install</h1>
      <SavedNote flag={one(query.saved)} text="The account list was updated." />
      <Link className="btn btn-rose" href="/admin/users/new">
        New account
      </Link>
      <table className="margin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Starts</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {users.map((person) => (
            <tr key={person.id}>
              <td>
                <Link href={`/admin/users/${person.id}`}>{person.name}</Link>
                <div className="muted">{person.email}</div>
              </td>
              <td>{person.role.name}</td>
              <td>{person._count.starts}</td>
              <td>{person.active ? "Active" : "Inactive"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
