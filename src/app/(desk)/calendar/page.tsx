import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { marginBooks } from "@/lib/books";
import { addDays, isoDate, isoMonth, monthCells, parseMonth, sameDay } from "@/lib/cycle";
import { formatDay, formatMonth, one } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Calendar" };

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const anchor = parseMonth(one(query.month)) ?? new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const books = await marginBooks(user);
  const cells = monthCells(anchor);
  const prev = isoMonth(addDays(anchor, -1));
  const next = isoMonth(new Date(anchor.getFullYear(), anchor.getMonth() + 1, 1));

  return (
    <div>
      <PageIntro
        kicker="Calendar"
        title={formatMonth(anchor)}
        lede="Filled squares are logged start dates. A dashed square marked estimate is the next window, not a start you logged."
      />
      <div className="row-actions">
        <Link className="btn btn-ghost" href={`/calendar?month=${prev}`}>
          Previous
        </Link>
        <Link className="btn btn-ghost" href={`/calendar?month=${next}`}>
          Next
        </Link>
      </div>
      <div className="month" style={{ marginTop: "0.8rem" }}>
        {WEEKDAYS.map((name) => (
          <div className="day-name" key={name}>
            {name}
          </div>
        ))}
        {cells.map((day, index) => {
          if (!day) return <div className="day-cell empty" key={`empty-${index}`} />;
          const starts = books.flatMap((book) =>
            book.starts
              .filter((start) => sameDay(start.startedOn, day))
              .map((start) => ({ start, person: book.person.name })),
          );
          const windows = books.flatMap((book) =>
            book.book.estimate && sameDay(book.book.estimate.laterOn, day)
              ? [{ person: book.person.name, days: book.book.estimate.lengthDays }]
              : [],
          );
          const marked = starts.length > 0;
          const windowed = windows.length > 0;
          return (
            <div className={`day-cell${marked ? " marked" : ""}${windowed ? " window" : ""}`} key={isoDate(day)}>
              <strong>{day.getDate()}</strong>
              {starts.map((item) => (
                <div key={item.start.id}>
                  <Link href={`/starts/${item.start.id}`}>{item.person}</Link>
                </div>
              ))}
              {windows.map((item) => (
                <div key={`${item.person}-window`}>
                  <span className="chip">Estimate</span> {item.person} · {item.days}d
                </div>
              ))}
            </div>
          );
        })}
      </div>
      <p className="muted">Showing {formatDay(anchor)} through the end of the month. The estimate is not fertility advice.</p>
    </div>
  );
}
