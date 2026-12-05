import Link from "next/link";
import { CycleTable } from "@/components/cycle-table";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Cycle stats" };

export default async function AdminCyclesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("starts.read.all");
  const kind = one((await searchParams).kind);
  const rows = await prisma.cycleStat.findMany({
    where: {
      ...(kind === "estimate" ? { estimate: true } : {}),
      ...(kind === "measured" ? { estimate: false } : {}),
    },
    include: { user: { select: { name: true } } },
    orderBy: [{ estimate: "asc" }, { earlierOn: "desc" }],
  });
  return (
    <div>
      <p className="kicker">Cycle stats</p>
      <h1>Filed lengths and estimates</h1>
      <div className="row-actions">
        <Link className="btn btn-ghost" href="/admin/cycles">All</Link>
        <Link className="btn btn-ghost" href="/admin/cycles?kind=measured">Measured</Link>
        <Link className="btn btn-ghost" href="/admin/cycles?kind=estimate">Estimates</Link>
      </div>
      <CycleTable rows={rows} hrefBase="/admin/cycles" showPerson />
    </div>
  );
}
