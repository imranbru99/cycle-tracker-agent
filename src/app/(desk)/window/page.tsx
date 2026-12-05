import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { marginBooks } from "@/lib/books";
import { estimateSentence, formatMean, isoDate } from "@/lib/cycle";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { estimateEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Next window" };

export default async function WindowPage() {
  const user = await requireUser();
  const books = await marginBooks(user);
  const ids = books.map((book) => book.person.id);
  const [enabled, filed] = await Promise.all([
    estimateEnabled(),
    ids.length
      ? prisma.cycleStat.findMany({ where: { estimate: true, userId: { in: ids } } })
      : Promise.resolve([]),
  ]);
  const filedByUser = new Map(filed.map((row) => [row.userId, row]));

  return (
    <div>
      <PageIntro
        kicker="Next window"
        title="An estimate from the last three gaps"
        lede="This page shows the live average of the dates currently in the margin. It is an estimate. It is not a diagnosis and it is not fertility advice."
      />
      <p className={enabled ? "note-ok" : "note-bad"}>
        {enabled
          ? "estimateEnabled is on. CYCLE_ESTIMATE may file this figure."
          : "estimateEnabled is off. CYCLE_ESTIMATE will skip and will not write or remove filed stats. The numbers below are still computed from the dates."}
      </p>
      {books.length === 0 ? <p>No start dates are in this view yet.</p> : null}
      {books.map((entry) => {
        const stored = filedByUser.get(entry.person.id);
        const live = entry.book.estimate;
        const mismatch =
          !!live &&
          !!stored &&
          (stored.lengthDays !== live.lengthDays || stored.laterOn.getTime() !== live.laterOn.getTime());
        return (
          <section className="panel" key={entry.person.id} style={{ marginTop: "0.8rem" }}>
            <h2>{entry.person.name}</h2>
            {live ? (
              <>
                <p className="figure">{formatDay(live.laterOn)}</p>
                <p>
                  <span className="chip">Estimate</span> {live.lengthDays} days · exact mean {formatMean(live.exactMean)} ·{" "}
                  {isoDate(live.laterOn)}
                </p>
                <p>{estimateSentence(live)}</p>
              </>
            ) : (
              <p>This margin needs two start dates before a window can be estimated.</p>
            )}
            {stored ? (
              <p className="muted">
                Filed estimate: {stored.lengthDays} days, window {formatDay(stored.laterOn)}.{" "}
                <Link href={`/cycles/${stored.id}`}>Open the filed row</Link>
              </p>
            ) : (
              <p className="muted">No estimate row is filed yet. Run CYCLE_ESTIMATE after the flag is on.</p>
            )}
            {mismatch ? (
              <p>The filed row does not match the dates. The job has not refreshed it, or the flag was off when it last ran.</p>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
