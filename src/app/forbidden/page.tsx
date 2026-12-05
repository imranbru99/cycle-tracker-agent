import Link from "next/link";

export const metadata = { title: "Not allowed" };

export default function ForbiddenPage() {
  return (
    <main id="main" className="wrap" style={{ padding: "3rem 0" }}>
      <p className="kicker">Studio</p>
      <h1>That page is closed to this role</h1>
      <p className="lede">
        Staff can keep start dates, run CYCLE_ESTIMATE, and edit the journal. Staff cannot edit roles or delete accounts.
        A member margin stays on the member&apos;s own start dates.
      </p>
      <div className="row-actions">
        <Link className="btn btn-rose" href="/dashboard">
          Back to the margin
        </Link>
        <Link className="btn btn-ghost" href="/">
          Front page
        </Link>
      </div>
    </main>
  );
}
