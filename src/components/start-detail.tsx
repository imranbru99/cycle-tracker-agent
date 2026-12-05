import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Flash } from "@/components/bits";
import { PrintButton } from "@/components/print-button";
import { canEditStart, canViewStart } from "@/lib/access";
import { buildCycleBook, isoDate } from "@/lib/cycle";
import { prisma } from "@/lib/db";
import { formatDay, one } from "@/lib/format";
import { deleteStart } from "@/server/start-actions";
import { requireUser } from "@/server/session";

export async function StartDetail({
  id,
  surface,
  searchParams,
}: {
  id: string;
  surface: "desk" | "admin";
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const start = await prisma.periodStart.findUnique({
    where: { id },
    include: { user: { select: { id: true, name: true, email: true } } },
  });
  if (!start) notFound();
  if (!canViewStart(user, start.userId)) redirect("/forbidden");

  const siblings = await prisma.periodStart.findMany({
    where: { userId: start.userId },
    orderBy: { startedOn: "asc" },
  });
  const book = buildCycleBook(siblings.map((row) => row.startedOn));
  const closed = book.measured.find((gap) => gap.laterOn.getTime() === start.startedOn.getTime());
  const opened = book.measured.find((gap) => gap.earlierOn.getTime() === start.startedOn.getTime());
  const base = surface === "admin" ? "/admin/starts" : "/starts";
  const editable = canEditStart(user, start.userId);

  return (
    <article>
      <p className="kicker">{surface === "admin" ? "Studio" : "Margin"}</p>
      <h1>{formatDay(start.startedOn)}</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="The start date was saved. A CYCLE_ESTIMATE job is queued." />
      <div className="row-actions no-print">
        <PrintButton />
        {editable ? (
          <Link className="btn btn-rose" href={`${base}/${start.id}/edit`}>
            Edit
          </Link>
        ) : null}
        <Link className="btn btn-ghost" href={base}>
          All starts
        </Link>
      </div>
      <div className="split" style={{ marginTop: "1rem" }}>
        <section className="panel ruled">
          <h2>The date</h2>
          <p>
            <strong>{isoDate(start.startedOn)}</strong> for {start.user.name}.
          </p>
          <p>{start.note ? start.note : "No note was written beside this date."}</p>
          <p className="muted">{start.user.email}</p>
        </section>
        <section className="panel">
          <h2>Gaps that touch this date</h2>
          {closed ? (
            <p>
              Cycle length closing on this date: <strong>{closed.lengthDays} days</strong> since {formatDay(closed.earlierOn)}.
              That length is the count of calendar days between the two starts.
            </p>
          ) : (
            <p>This is the earliest start on the account, so no earlier gap closes here.</p>
          )}
          {opened ? (
            <p>
              The next start is {formatDay(opened.laterOn)}, which is <strong>{opened.lengthDays} days</strong> later.
            </p>
          ) : (
            <p>No later start is on record after this date.</p>
          )}
          {book.estimate && start.startedOn.getTime() === book.estimate.earlierOn.getTime() ? (
            <p>
              Because this is the latest start, the live next-window estimate lands on {formatDay(book.estimate.laterOn)} (
              {book.estimate.lengthDays} days). That figure is an estimate, not a diagnosis and not fertility advice.
            </p>
          ) : null}
        </section>
      </div>
      {editable ? (
        <form className="panel no-print" action={deleteStart} style={{ marginTop: "1rem" }}>
          <input type="hidden" name="id" value={start.id} />
          <input type="hidden" name="surface" value={surface} />
          <h2>Remove this start</h2>
          <p className="muted">Removing a date queues CYCLE_ESTIMATE so the filed gaps can be rewritten when the flag is on.</p>
          <label>
            <span>
              <input type="checkbox" name="confirm" /> I want this start date removed
            </span>
          </label>
          <button className="btn" type="submit">
            Remove start date
          </button>
        </form>
      ) : null}
    </article>
  );
}
