import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { CycleTable } from "@/components/cycle-table";
import { seesAllStarts, statWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Cycle lengths" };

export default async function CyclesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const kind = one(query.kind);
  const rows = await prisma.cycleStat.findMany({
    where: {
      ...statWhere(user),
      ...(kind === "estimate" ? { estimate: true } : {}),
      ...(kind === "measured" ? { estimate: false } : {}),
    },
    include: { user: { select: { name: true } } },
    orderBy: [{ estimate: "asc" }, { earlierOn: "desc" }],
  });
  return (
    <div>
      <PageIntro
        kicker="Cycle lengths"
        title="Filed by CYCLE_ESTIMATE"
        lede="Measured rows are days between two start dates. A row marked estimate is the next window, not a logged start."
      />
      <div className="row-actions">
        <Link className="btn btn-ghost" href="/cycles">
          All
        </Link>
        <Link className="btn btn-ghost" href="/cycles?kind=measured">
          Measured
        </Link>
        <Link className="btn btn-ghost" href="/cycles?kind=estimate">
          Estimates
        </Link>
      </div>
      <CycleTable rows={rows} hrefBase="/cycles" showPerson={seesAllStarts(user)} />
    </div>
  );
}
