import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { featuresOf } from "@/lib/format";

export const metadata = { title: "Tiers" };

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="wrap">
      <PageIntro
        kicker="Tiers"
        title="Pay for seats, not for a reading"
        lede="Every tier uses the same gap rule. A higher tier does not turn the estimate into advice."
      />
      <Disclaimer />
      <div className="plan-grid">
        {plans.map((plan) => (
          <article className="card" key={plan.id} style={plan.highlighted ? { borderColor: "var(--rose)" } : undefined}>
            <h2>{plan.name}</h2>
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
      <p className="muted">These tiers are a catalog on this install. There is no card form on this page.</p>
    </div>
  );
}
