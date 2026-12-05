import { notFound } from "next/navigation";
import { ErrorNote, SavedNote } from "@/components/bits";
import { prisma } from "@/lib/db";
import { errorText, one } from "@/lib/format";
import { isAdmin } from "@/lib/permissions";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Role" };

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const held = new Set(role.permissions.map((row) => row.permissionId));
  return (
    <div>
      <p className="kicker">Role</p>
      <h1>{role.name}</h1>
      <SavedNote flag={one(query.saved)} text="Role permissions saved." />
      <ErrorNote text={errorText(one(query.error))} />
      {isAdmin(actor) ? (
        <form className="fields" action={saveRole}>
          <input type="hidden" name="id" value={role.id} />
          <label>
            Description
            <textarea name="description" defaultValue={role.description} required minLength={8} />
          </label>
          <fieldset className="check-list">
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label key={permission.id}>
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={held.has(permission.id)} />
                <span>
                  <strong>{permission.name}</strong>
                  <span className="muted"> — {permission.key}. {permission.description}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <button className="btn btn-rose" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <div>
          <p>Staff cannot edit roles. The current permissions are listed below.</p>
          <ul>
            {permissions
              .filter((permission) => held.has(permission.id))
              .map((permission) => (
                <li key={permission.id}>
                  {permission.name} <span className="muted">({permission.key})</span>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}
