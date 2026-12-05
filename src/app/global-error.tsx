"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", background: "#1c1817", color: "#f6efe9", padding: "2rem" }}>
        <h1>Cycle Margin needs a moment</h1>
        <p>The page failed before it could render. This is not a diagnosis, not fertility advice, and not medical treatment.</p>
        {error.digest ? <p>Reference {error.digest}</p> : null}
        <button type="button" onClick={() => reset()}>
          Try again
        </button>
      </body>
    </html>
  );
}
