import Link from "next/link";
import { Empty } from "@/components/bits";
import { LengthBars } from "@/components/length-bars";
import { marginBooks } from "@/lib/books";
import { estimateSentence, isoDate } from "@/lib/cycle";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { estimateEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const [books, unread, enabled] = await Promise.all([
    marginBooks(user),
    prisma.notification.count({ where: { userId: user.id, read: false } }),
    estimateEnabled(),
  ]);
  const own = books.find((book) => book.person.id === user.id) ?? books[0];
  const startCount = books.reduce((sum, book) => sum + book.starts.length, 0);

  return (
    <div>
      <p className="kicker">Dashboard</p>
      <h1>Hello, {user.name.split(" ")[0]}</h1>
      <p className="lede">
        {enabled
          ? "CYCLE_ESTIMATE is allowed to file cycle stats."
          : "estimateEnabled is off. The job will skip and will not write or remove cycle stats. The figure below is still a live estimate from the dates."}
      </p>
      <div className="stat-row">
        <article className="card">
          <span className="muted">Start dates in view</span>
          <b>{startCount}</b>
        </article>
        <article className="card">
          <span className="muted">Measured gaps</span>
          <b>{books.reduce((sum, book) => sum + book.book.measured.length, 0)}</b>
        </article>
        <article className="card">
          <span className="muted">Unread notices</span>
          <b>{unread}</b>
        </article>
        <article className="card">
          <span className="muted">Your role</span>
          <b>{user.role}</b>
        </article>
      </div>
      {!own || own.starts.length === 0 ? (
        <Empty
          title="No start dates yet"
          body="Log the day a period started. A second date is what creates the first cycle length."
          href="/starts/new"
          action="Log a start"
        />
      ) : (
        <div className="split" style={{ marginTop: "1rem" }}>
          <section className="panel">
            <h2>Latest start</h2>
            <p className="figure">{formatDay(own.starts[own.starts.length - 1].startedOn)}</p>
            <p>{own.starts[own.starts.length - 1].note || "No note on the latest start."}</p>
            <LengthBars gaps={own.book.measured} />
          </section>
          <section className="panel">
            <h2>Next window</h2>
            {own.book.estimate ? (
              <>
                <p className="figure">{formatDay(own.book.estimate.laterOn)}</p>
                <p>{estimateSentence(own.book.estimate)}</p>
                <p className="muted">Counted from {isoDate(own.book.estimate.earlierOn)}.</p>
              </>
            ) : (
              <p>One more start date is needed before a window can be estimated.</p>
            )}
            <Link className="btn btn-rose" href="/window">
              Open the window page
            </Link>
          </section>
        </div>
      )}
    </div>
  );
}
