import { PageIntro } from "@/components/bits";
import { seesAllStarts } from "@/lib/access";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "CSV" };

export default async function ExportPage() {
  const user = await requireUser();
  const all = seesAllStarts(user) || can(user, "export.starts");
  return (
    <div>
      <PageIntro
        kicker="CSV"
        title="Download the margin"
        lede="Start dates include the days since the previous start when a gap exists. Cycle stats include measured lengths and the estimate row."
      />
      <div className="card-grid">
        <article className="card">
          <h2>Your start dates</h2>
          <p>The dates and notes on your own account, plus the measured gap that closes on each date.</p>
          <a className="btn btn-rose" href="/api/starts/export?scope=own">
            Download starts
          </a>
        </article>
        <article className="card">
          <h2>Your cycle stats</h2>
          <p>Filed rows only. An estimate row is marked yes in the estimate column.</p>
          <a className="btn btn-rose" href="/api/cycles/export?scope=own">
            Download cycle stats
          </a>
        </article>
        {all ? (
          <article className="card">
            <h2>Every margin</h2>
            <p>Studio export of every person’s starts and of every filed cycle stat.</p>
            <div className="row-actions">
              <a className="btn" href="/api/starts/export?scope=all">
                All starts
              </a>
              <a className="btn" href="/api/cycles/export?scope=all">
                All cycle stats
              </a>
            </div>
          </article>
        ) : null}
      </div>
    </div>
  );
}
