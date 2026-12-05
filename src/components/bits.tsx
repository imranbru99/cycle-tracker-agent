import Link from "next/link";
import { errorText } from "@/lib/format";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="brand" style={light ? { color: "inherit" } : undefined}>
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#8d3a48" />
        <rect x="7" y="5" width="3" height="26" rx="1" fill="#f8e4e7" />
        <rect x="14" y="10" width="16" height="2" rx="1" fill="#f3efe9" />
        <rect x="14" y="16" width="13" height="2" rx="1" fill="#f3efe9" />
        <rect x="14" y="22" width="10" height="2" rx="1" fill="#f3efe9" />
      </svg>
      <strong>
        Cycle <span>Margin</span>
      </strong>
    </Link>
  );
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header>
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export function SavedNote({ flag, text }: { flag?: string; text: string }) {
  if (!flag) return null;
  return (
    <p className="note-ok" role="status">
      {text}
    </p>
  );
}

export function ErrorNote({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <p className="note-bad" role="alert">
      {text}
    </p>
  );
}

export function Flash({
  saved,
  error,
  savedMessage,
}: {
  saved?: string;
  error?: string;
  savedMessage: string;
}) {
  return (
    <>
      <SavedNote flag={saved} text={savedMessage} />
      <ErrorNote text={errorText(error)} />
    </>
  );
}

export function Empty({ title, body, href, action }: { title: string; body: string; href?: string; action?: string }) {
  return (
    <div className="panel">
      <h2>{title}</h2>
      <p className="muted">{body}</p>
      {href && action ? (
        <Link className="btn btn-rose" href={href}>
          {action}
        </Link>
      ) : null}
    </div>
  );
}
