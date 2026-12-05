"use client";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="wrap" style={{ padding: "2rem 0" }}>
      <p className="kicker">Cycle Margin</p>
      <h1>This page did not open</h1>
      <p>The margin hit a problem while drawing this view. Nothing on this screen is a diagnosis, fertility advice, or treatment.</p>
      {error.digest ? <p className="muted">Reference {error.digest}</p> : null}
      <button className="btn btn-rose" type="button" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
