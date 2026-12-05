import { PageIntro } from "@/components/bits";
import { LengthBars } from "@/components/length-bars";
import { marginBooks } from "@/lib/books";
import { requireUser } from "@/server/session";

export const metadata = { title: "Span" };

export default async function SpanPage() {
  const user = await requireUser();
  const books = await marginBooks(user);
  return (
    <div>
      <PageIntro
        kicker="Span"
        title="Shortest and longest gaps"
        lede="These are distances between start dates. They are not a health range and they are not a prompt for treatment."
      />
      {books.length === 0 ? <p>No start dates are in this view.</p> : null}
      {books.map((entry) => {
        const lengths = entry.book.measured.map((gap) => gap.lengthDays);
        const shortest = lengths.length ? Math.min(...lengths) : null;
        const longest = lengths.length ? Math.max(...lengths) : null;
        return (
          <section className="panel" key={entry.person.id} style={{ marginBottom: "0.8rem" }}>
            <h2>{entry.person.name}</h2>
            {shortest == null ? (
              <p>Two start dates are needed before a span exists.</p>
            ) : (
              <p>
                Shortest gap: <strong>{shortest} days</strong>. Longest gap: <strong>{longest} days</strong>. Count of gaps:{" "}
                {lengths.length}. The next-window estimate still uses only the last three, not this full span.
              </p>
            )}
            <LengthBars gaps={entry.book.measured} />
          </section>
        );
      })}
    </div>
  );
}
