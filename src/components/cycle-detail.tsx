import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { PrintButton } from "@/components/print-button";
import { canViewStart } from "@/lib/access";
import { isoDate } from "@/lib/cycle";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { requireUser } from "@/server/session";

export async function CycleDetail({ id, surface }: { id: string; surface: "desk" | "admin" }) {
  const user = await requireUser();
  const stat = await prisma.cycleStat.findUnique({
    where: { id },
    include: { user: { select: { id: true, name: true, email: true } } },
  });
  if (!stat) notFound();
  if (!canViewStart(user, stat.userId)) redirect("/forbidden");
  const base = surface === "admin" ? "/admin/cycles" : "/cycles";

  return (
    <article>
      <p className="kicker">{stat.estimate ? "Filed estimate" : "Filed cycle length"}</p>
      <h1>{stat.estimate ? "Next-window estimate" : `${stat.lengthDays} day cycle length`}</h1>
      <div className="row-actions no-print">
        <PrintButton />
        <Link className="btn btn-ghost" href={base}>
          All cycle stats
        </Link>
        <Link className="btn btn-ghost" href="/window">
          Live window
        </Link>
      </div>
      <section className="panel" style={{ marginTop: "1rem" }}>
        <p>
          {stat.estimate ? <span className="chip">Estimate</span> : <span className="chip chip-quiet">Measured length</span>}
        </p>
        <p>
          <strong>{stat.lengthDays} days</strong> from {formatDay(stat.earlierOn)} ({isoDate(stat.earlierOn)}) to{" "}
          {formatDay(stat.laterOn)} ({isoDate(stat.laterOn)}).
        </p>
        {stat.estimate ? (
          <p>Averaged from {stat.sampleSize} gap{stat.sampleSize === 1 ? "" : "s"}. The later date is the estimated window, not a logged start.</p>
        ) : (
          <p>Both dates are logged start dates. The length is the number of calendar days between them.</p>
        )}
        <p>{stat.detail}</p>
        <p className="muted">
          Filed for {stat.user.name} ({stat.user.email}). This row is written by the CYCLE_ESTIMATE job. It is not a diagnosis
          and it is not fertility advice.
        </p>
      </section>
    </article>
  );
}
