import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { prisma } from "@/lib/db";
import { featuresOf } from "@/lib/format";
import { publicBrand } from "@/lib/settings";

export default async function HomePage() {
  const [brand, quotes, plans] = await Promise.all([
    publicBrand(),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, take: 3 }),
    prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" }, take: 3 }),
  ]);

  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <p className="kicker">{brand.bookName}</p>
          <h1>Write the start date. The margin counts the days.</h1>
          <p className="lede">
            {brand.companyName} keeps the period start dates you choose to log, with an optional note beside each one.
            Cycle length is the number of days between two starts. The next window is the average of the last three gaps,
            and the page calls it an estimate.
          </p>
          <div className="row-actions">
            <Link className="btn btn-rose" href="/register">
              Open a margin
            </Link>
            <Link className="btn btn-ghost" href="/method">
              Read the gap rule
            </Link>
          </div>
        </div>
        <div className="panel" style={{ display: "grid", placeItems: "center", minHeight: "16rem" }}>
          <div className="margin-stamp">
            <div>
              <div style={{ fontSize: "0.75rem", letterSpacing: "0.14em" }}>ESTIMATE</div>
              <div style={{ fontSize: "1.6rem" }}>last 3</div>
              <div style={{ fontSize: "0.85rem" }}>gaps</div>
            </div>
          </div>
        </div>
      </section>
      <Disclaimer />
      <section className="card-grid">
        <article className="card">
          <h2>A date, then a note</h2>
          <p>You type the calendar day a period started. The note is optional. Cycle Margin does not score symptoms or suggest care.</p>
        </article>
        <article className="card">
          <h2>Days between starts</h2>
          <p>Each pair of consecutive dates becomes a cycle length. The length is counted. It is not a field you invent.</p>
        </article>
        <article className="card">
          <h2>A labeled estimate</h2>
          <p>The next window averages the last three lengths and rounds to a whole day. Fewer than three gaps uses every gap on record and says so.</p>
        </article>
      </section>
      <section style={{ marginTop: "1.6rem" }}>
        <h2>From people who keep a date margin</h2>
        <div className="card-grid">
          {quotes.map((quote) => (
            <blockquote className="card" key={quote.id}>
              <p className="quote">“{quote.quote}”</p>
              <p className="muted">
                {quote.name}
                {quote.role ? ` · ${quote.role}` : ""}
              </p>
            </blockquote>
          ))}
        </div>
      </section>
      <section style={{ marginTop: "1.6rem" }}>
        <h2>Tiers</h2>
        <div className="plan-grid">
          {plans.map((plan) => (
            <article className="card" key={plan.id} style={plan.highlighted ? { borderColor: "var(--rose)" } : undefined}>
              <h3>{plan.name}</h3>
              <p className="figure">
                {plan.price} <span style={{ fontSize: "1rem" }}>{plan.period}</span>
              </p>
              <p>{plan.description}</p>
              <ul>
                {featuresOf(plan.features).map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p>
          <Link href="/pricing">Compare the tiers</Link>
        </p>
      </section>
    </div>
  );
}
