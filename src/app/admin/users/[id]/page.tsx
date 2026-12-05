import { notFound } from "next/navigation";
import { ErrorNote, SavedNote } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { errorText, one } from "@/lib/format";
import { isAdmin } from "@/lib/permissions";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Account" };

export default async function UserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const [person, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true, _count: { select: { starts: true } } } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!person) notFound();
  const canWrite = actor.permissions.includes("users.write") || actor.role === "ADMIN";
  return (
    <div>
      <p className="kicker">{person.role.name}</p>
      <h1>{person.name}</h1>
      <SavedNote flag={one(query.saved)} text="Account saved." />
      <ErrorNote text={errorText(one(query.error))} />
      <p className="muted">
        {person._count.starts} start date{person._count.starts === 1 ? "" : "s"} on this margin.
      </p>
      {canWrite ? (
        <UserForm
          roles={roles}
          user={{
            id: person.id,
            name: person.name,
            email: person.email,
            phone: person.phone,
            address: person.address,
            roleId: person.roleId,
            active: person.active,
            notifyOnEstimate: person.notifyOnEstimate,
          }}
        />
      ) : (
        <p>You can read this account. Editing needs the users.write permission.</p>
      )}
      {isAdmin(actor) ? (
        <form className="panel" action={deleteUser} style={{ marginTop: "1rem" }}>
          <input type="hidden" name="id" value={person.id} />
          <h2>Delete account</h2>
          <p>This removes the person, their start dates, and their cycle stats. Staff cannot do this.</p>
          <label>
            <span>
              <input type="checkbox" name="confirm" /> Delete this account
            </span>
          </label>
          <button className="btn" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="muted">Staff cannot delete accounts.</p>
      )}
    </div>
  );
}
