import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap" style={{ padding: "3rem 0" }}>
      <p className="kicker">Missing page</p>
      <h1>That line is not in the margin</h1>
      <p className="lede">The address does not match a public page, a start date, or a studio ledger.</p>
      <Link className="btn btn-rose" href="/">
        Back to the front page
      </Link>
    </main>
  );
}
