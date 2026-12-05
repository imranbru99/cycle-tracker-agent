import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New account" };

export default async function NewUserPage() {
  await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <div>
      <p className="kicker">Accounts</p>
      <h1>Create an account</h1>
      <p className="muted">Staff cannot assign the admin role. The server refuses that choice.</p>
      <UserForm roles={roles} />
    </div>
  );
}
