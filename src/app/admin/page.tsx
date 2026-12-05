import Link from "next/link";
import { prisma } from "@/lib/db";
import { estimateEnabled } from "@/lib/settings";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Studio" };

export default async function AdminHomePage() {
  const actor = await requireDesk();
  const [starts, estimates, users, jobs, messages, enabled] = await Promise.all([
    prisma.periodStart.count(),
    prisma.cycleStat.count({ where: { estimate: true } }),
    prisma.user.count(),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.contactMessage.count(),
    estimateEnabled(),
  ]);
  const cards = [
    ["Start dates", starts, "/admin/starts"],
    ["Filed estimates", estimates, "/admin/cycles?kind=estimate"],
    ["Accounts", users, "/admin/users"],
    ["Pending jobs", jobs, "/admin/jobs"],
    ["Messages", messages, "/admin/contacts"],
  ] as const;
  return (
    <div>
      <p className="kicker">Studio</p>
      <h1>Margin desk</h1>
      <p className="lede">
        Signed in as {actor.name}. estimateEnabled is {enabled ? "on" : "off"}. Staff cannot edit roles or delete accounts.
      </p>
      <div className="stat-row">
        {cards.map(([label, value, href]) => (
          <Link className="card" key={label} href={href}>
            <span className="muted">{label}</span>
            <b>{value}</b>
          </Link>
        ))}
      </div>
    </div>
  );
}
