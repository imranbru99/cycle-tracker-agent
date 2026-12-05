import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Roles" };

export default async function RolesPage() {
  const actor = await requireDesk();
  const roles = await prisma.role.findMany({
    include: { _count: { select: { permissions: true, users: true } } },
    orderBy: { name: "asc" },
  });
  return (
    <div>
      <p className="kicker">Roles</p>
      <h1>Who can do what</h1>
      <p className="muted">
        {actor.role === "ADMIN"
          ? "Admins can change the permissions on a role."
          : "Staff can read roles. Staff cannot edit them."}
      </p>
      <table className="margin-table">
        <thead>
          <tr>
            <th>Role</th>
            <th>Permissions</th>
            <th>Accounts</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role) => (
            <tr key={role.id}>
              <td>
                <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
                <div className="muted">{role.description}</div>
              </td>
              <td>{role._count.permissions}</td>
              <td>{role._count.users}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
