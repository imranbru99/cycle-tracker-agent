import Link from "next/link";
import { SavedNote } from "@/components/bits";
import { StartTable } from "@/components/start-table";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All starts" };

export default async function AdminStartsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("starts.read.all");
  const query = await searchParams;
  const rows = await prisma.periodStart.findMany({
    include: { user: { select: { name: true, email: true } } },
    orderBy: { startedOn: "desc" },
  });
  return (
    <div>
      <p className="kicker">Starts</p>
      <h1>Every start date</h1>
      <SavedNote flag={one(query.saved)} text="The margin was updated." />
      <Link className="btn btn-rose" href="/admin/starts/new">
        Log a start
      </Link>
      <StartTable rows={rows} hrefBase="/admin/starts" showPerson />
    </div>
  );
}
