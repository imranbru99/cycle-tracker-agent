import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { Logo } from "@/components/bits";
import { ThemeToggle } from "@/components/theme-toggle";
import { logout } from "@/server/auth-actions";
import type { SessionUser } from "@/lib/types";

const PUBLIC = [
  ["/about", "About"],
  ["/how-it-works", "How it works"],
  ["/method", "Gap rule"],
  ["/features", "The margin"],
  ["/pricing", "Tiers"],
  ["/blog", "Journal"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
] as const;

export function SiteHeader({ user, companyName }: { user: SessionUser | null; companyName: string }) {
  return (
    <header className="rose-bar">
      <div className="rose-bar-inner">
        <Logo light />
        <span className="sr-only">{companyName}</span>
        <nav className="rose-nav" aria-label="Public">
          {PUBLIC.map(([href, label]) => (
            <Link key={href} className="rose-link" href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="bar-actions">
          <ThemeToggle />
          {user ? (
            <Link className="btn btn-rose" href="/dashboard">
              Open the margin
            </Link>
          ) : (
            <Link className="btn btn-rose" href="/login">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ supportEmail }: { supportEmail: string }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p style={{ maxWidth: "36rem", margin: 0 }}>
          A personal margin for period start dates. Cycle length is the days between starts. The next window is an
          average, labeled an estimate. It is not a diagnosis, not fertility advice, and not medical treatment. Software
          contact: Imran Ahmed, <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>. Margin mail: {supportEmail}.
        </p>
        <nav aria-label="Footer" style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/accessibility">Access</Link>
          <Link href="/glossary">Glossary</Link>
          <a href="https://github.com/imranbru99">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}

const DESK = [
  ["/dashboard", "Dashboard"],
  ["/starts", "Start dates"],
  ["/starts/new", "Log a start"],
  ["/cycles", "Cycle lengths"],
  ["/window", "Next window"],
  ["/calendar", "Calendar"],
  ["/span", "Span"],
  ["/recent", "Last three"],
  ["/notes", "Notes"],
  ["/export", "CSV"],
  ["/guide", "How to log"],
  ["/notifications", "Notices"],
  ["/profile", "Profile"],
  ["/settings", "Preferences"],
] as const;

function activeHref(path: string, links: readonly (readonly [string, string])[]) {
  return links
    .filter(([href]) => path === href || path.startsWith(`${href}/`))
    .sort((a, b) => b[0].length - a[0].length)[0]?.[0];
}

export function DeskShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  const current = activeHref(path, DESK);
  return (
    <div className="desk">
      <aside className="spine">
        <Logo light />
        <p style={{ margin: "0.8rem 0 0", fontSize: "0.9rem" }}>{user.name}</p>
        <p style={{ margin: 0, opacity: 0.8, fontSize: "0.8rem" }}>{user.role}</p>
        <nav aria-label="Margin book">
          {DESK.map(([href, label]) => (
            <Link key={href} className="nav-link" href={href} aria-current={current === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
          {user.role !== "USER" ? (
            <Link className="nav-link" href="/admin">
              Studio
            </Link>
          ) : null}
        </nav>
        <form action={logout} style={{ marginTop: "1rem" }}>
          <button className="btn btn-ghost" type="submit">
            Sign out
          </button>
        </form>
      </aside>
      <div className="sheet">
        <div className="sheet-pad">
          <Disclaimer compact />
          {children}
        </div>
      </div>
    </div>
  );
}

const ADMIN = [
  ["/admin", "Overview"],
  ["/admin/charts", "Charts"],
  ["/admin/starts", "Starts"],
  ["/admin/cycles", "Cycle stats"],
  ["/admin/users", "Accounts"],
  ["/admin/roles", "Roles"],
  ["/admin/permissions", "Permissions"],
  ["/admin/audit", "Audit"],
  ["/admin/jobs", "Jobs"],
  ["/admin/settings", "Settings"],
  ["/admin/blog", "Journal"],
  ["/admin/notifications", "Notices"],
  ["/admin/contacts", "Messages"],
  ["/admin/testimonials", "Quotes"],
  ["/admin/pricing", "Tiers"],
  ["/admin/media", "Media"],
] as const;

export function AdminShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  const current = activeHref(path, ADMIN);
  return (
    <div>
      <div className="band">
        <strong>Studio</strong>
        <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", flexWrap: "wrap" }}>
          <span>
            {user.name} · {user.role}
          </span>
          <ThemeToggle />
          <Link className="btn btn-ghost" href="/dashboard">
            Back to the margin
          </Link>
          <form action={logout}>
            <button className="btn btn-ghost" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </div>
      <div className="desk">
        <aside className="rail">
          <nav aria-label="Studio">
            {ADMIN.map(([href, label]) => (
              <Link key={href} className="nav-link" href={href} aria-current={current === href ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="ledger-pad">
          <Disclaimer compact />
          {children}
        </div>
      </div>
    </div>
  );
}
