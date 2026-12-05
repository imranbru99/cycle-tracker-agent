import { PageIntro } from "@/components/bits";
import { marginBooks } from "@/lib/books";
import { GAP_WINDOW } from "@/lib/copy";
import { formatDay } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Last three" };

export default async function RecentPage() {
  const user = await requireUser();
  const books = await marginBooks(user);
  return (
    <div>
      <PageIntro
        kicker="Last three"
        title="The gaps that feed the estimate"
        lede={`The next window averages up to ${GAP_WINDOW} measured lengths. Older gaps stay in the book and stay out of that average.`}
      />
      {books.map((entry) => {
        const recent = entry.book.measured.slice(-GAP_WINDOW);
        return (
          <section className="panel" key={entry.person.id} style={{ marginBottom: "0.8rem" }}>
            <h2>{entry.person.name}</h2>
            {recent.length === 0 ? (
              <p>No gap is on record yet.</p>
            ) : (
              <ol>
                {recent.map((gap) => (
                  <li key={`${gap.earlierOn.toISOString()}-${gap.laterOn.toISOString()}`}>
                    {formatDay(gap.earlierOn)} to {formatDay(gap.laterOn)}: <strong>{gap.lengthDays} days</strong>
                  </li>
                ))}
              </ol>
            )}
            {entry.book.estimate ? (
              <p>
                <span className="chip">Estimate</span> Average rounded to {entry.book.estimate.lengthDays} days
                {recent.length < GAP_WINDOW ? ` from ${recent.length} gap${recent.length === 1 ? "" : "s"}` : " from the last three gaps"}.
              </p>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
