import { ErrorNote, SavedNote } from "@/components/bits";
import { prisma } from "@/lib/db";
import { errorText, one } from "@/lib/format";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Media" };

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <p className="kicker">Media</p>
      <h1>Mark register</h1>
      <p className="muted">Paths are names in the register, such as /marks/rose-rule.svg. This page does not upload files.</p>
      <SavedNote flag={one(query.saved)} text="Media register updated." />
      <ErrorNote text={errorText(one(query.error))} />
      <table className="margin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Path</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr key={asset.id}>
              <td>
                {asset.name}
                <div className="muted">{asset.mime}</div>
              </td>
              <td>{asset.path}</td>
              <td>{asset.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {assets.map((asset) => (
        <form key={asset.id} className="panel fields" action={saveMedia} style={{ marginTop: "0.8rem" }}>
          <input type="hidden" name="id" value={asset.id} />
          <div className="inline-fields">
            <label>
              Name
              <input name="name" defaultValue={asset.name} />
            </label>
            <label>
              Path
              <input name="path" defaultValue={asset.path} />
            </label>
          </div>
          <label>
            MIME
            <input name="mime" defaultValue={asset.mime} />
          </label>
          <label>
            Note
            <input name="note" defaultValue={asset.note} />
          </label>
          <div className="row-actions">
            <button className="btn btn-rose" type="submit">
              Save
            </button>
          </div>
        </form>
      ))}
      {assets.map((asset) => (
        <form key={`del-${asset.id}`} action={deleteMedia}>
          <input type="hidden" name="id" value={asset.id} />
          <button className="btn btn-ghost" type="submit">
            Remove {asset.name}
          </button>
        </form>
      ))}
      <form className="panel fields" action={saveMedia}>
        <h2>Add a mark</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Path
          <input name="path" required placeholder="/marks/example.svg" />
        </label>
        <label>
          MIME
          <input name="mime" defaultValue="image/svg+xml" />
        </label>
        <label>
          Note
          <input name="note" />
        </label>
        <button className="btn btn-rose" type="submit">
          Add mark
        </button>
      </form>
    </div>
  );
}
