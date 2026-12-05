import { ErrorNote, SavedNote } from "@/components/bits";
import { prisma } from "@/lib/db";
import { errorText, one } from "@/lib/format";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Quotes" };

export default async function TestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const rows = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <p className="kicker">Quotes</p>
      <h1>Front-page quotes</h1>
      <SavedNote flag={one(query.saved)} text="Quotes updated." />
      <ErrorNote text={errorText(one(query.error))} />
      {rows.map((row) => (
        <form className="panel fields" key={row.id} action={saveTestimonial} style={{ marginBottom: "0.8rem" }}>
          <input type="hidden" name="id" value={row.id} />
          <div className="inline-fields">
            <label>
              Name
              <input name="name" defaultValue={row.name} />
            </label>
            <label>
              Role
              <input name="role" defaultValue={row.role} />
            </label>
          </div>
          <label>
            Quote
            <textarea name="quote" defaultValue={row.quote} />
          </label>
          <label>
            Sort
            <input name="sortOrder" type="number" defaultValue={row.sortOrder} />
          </label>
          <label>
            <span>
              <input type="checkbox" name="published" defaultChecked={row.published} /> Published
            </span>
          </label>
          <button className="btn btn-rose" type="submit">
            Save quote
          </button>
        </form>
      ))}
      {rows.map((row) => (
        <form key={`del-${row.id}`} action={deleteTestimonial}>
          <input type="hidden" name="id" value={row.id} />
          <button className="btn btn-ghost" type="submit">
            Remove {row.name}
          </button>
        </form>
      ))}
      <form className="panel fields" action={saveTestimonial}>
        <h2>New quote</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Role
          <input name="role" />
        </label>
        <label>
          Quote
          <textarea name="quote" required />
        </label>
        <label>
          Sort
          <input name="sortOrder" type="number" defaultValue={rows.length + 1} />
        </label>
        <label>
          <span>
            <input type="checkbox" name="published" defaultChecked /> Published
          </span>
        </label>
        <button className="btn btn-rose" type="submit">
          Add quote
        </button>
      </form>
    </div>
  );
}
