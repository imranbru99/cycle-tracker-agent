import { LengthBars } from "@/components/length-bars";
import { marginBooks } from "@/lib/books";
import { formatMean } from "@/lib/cycle";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Charts" };

export default async function ChartsPage() {
  const actor = await requirePermission("starts.read.all");
  const books = await marginBooks(actor);
  return (
    <div>
      <p className="kicker">Charts</p>
      <h1>Lengths on the page</h1>
      <p className="lede">Bars show measured days between start dates. They are not a clinical chart.</p>
      {books.map((entry) => (
        <section className="panel" key={entry.person.id} style={{ marginBottom: "0.8rem" }}>
          <h2>{entry.person.name}</h2>
          <p>
            {entry.starts.length} start dates
            {entry.book.estimate
              ? ` · estimate ${entry.book.estimate.lengthDays} days (mean ${formatMean(entry.book.estimate.exactMean)})`
              : " · no estimate yet"}
          </p>
          <LengthBars gaps={entry.book.measured} />
        </section>
      ))}
    </div>
  );
}
