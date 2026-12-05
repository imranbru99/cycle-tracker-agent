import { ErrorNote, SavedNote } from "@/components/bits";
import { prisma } from "@/lib/db";
import { errorText, one } from "@/lib/format";
import { deletePlan, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Tiers" };

export default async function AdminPricingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <p className="kicker">Tiers</p>
      <h1>Pricing catalog</h1>
      <SavedNote flag={one(query.saved)} text="Tiers updated." />
      <ErrorNote text={errorText(one(query.error))} />
      {plans.map((plan) => (
        <form className="panel fields" key={plan.id} action={savePlan} style={{ marginBottom: "0.8rem" }}>
          <input type="hidden" name="id" value={plan.id} />
          <div className="inline-fields">
            <label>
              Name
              <input name="name" defaultValue={plan.name} />
            </label>
            <label>
              Price
              <input name="price" defaultValue={plan.price} />
            </label>
          </div>
          <label>
            Period
            <input name="period" defaultValue={plan.period} />
          </label>
          <label>
            Description
            <textarea name="description" defaultValue={plan.description} />
          </label>
          <label>
            Features, separated by |
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label>
            Sort
            <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
          </label>
          <label>
            <span>
              <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} /> Highlighted
            </span>
          </label>
          <button className="btn btn-rose" type="submit">
            Save tier
          </button>
        </form>
      ))}
      {plans.map((plan) => (
        <form key={`del-${plan.id}`} action={deletePlan}>
          <input type="hidden" name="id" value={plan.id} />
          <button className="btn btn-ghost" type="submit">
            Remove {plan.name}
          </button>
        </form>
      ))}
      <form className="panel fields" action={savePlan}>
        <h2>New tier</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Price
          <input name="price" required />
        </label>
        <label>
          Period
          <input name="period" defaultValue="per month" />
        </label>
        <label>
          Description
          <textarea name="description" />
        </label>
        <label>
          Features, separated by |
          <textarea name="features" />
        </label>
        <label>
          Sort
          <input name="sortOrder" type="number" defaultValue={plans.length + 1} />
        </label>
        <button className="btn btn-rose" type="submit">
          Add tier
        </button>
      </form>
    </div>
  );
}
