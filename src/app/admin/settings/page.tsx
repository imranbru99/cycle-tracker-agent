import { ErrorNote, SavedNote } from "@/components/bits";
import { prisma } from "@/lib/db";
import { errorText, one } from "@/lib/format";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function SettingsAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const rows = await prisma.setting.findMany();
  const map = new Map(rows.map((row) => [row.key, row.value]));
  return (
    <div>
      <p className="kicker">Settings</p>
      <h1>Install settings</h1>
      <SavedNote flag={one(query.saved)} text="Settings saved." />
      <ErrorNote text={errorText(one(query.error))} />
      <form className="fields" action={saveSettings}>
        <label>
          Company name
          <input name="companyName" defaultValue={map.get("companyName") || "Cycle Margin"} />
        </label>
        <label>
          Support email
          <input name="supportEmail" type="email" defaultValue={map.get("supportEmail") || "hello@cyclemargin.test"} />
        </label>
        <label>
          Book name
          <input name="bookName" defaultValue={map.get("bookName") || "Personal margin"} />
        </label>
        <label>
          <span>
            <input type="checkbox" name="estimateEnabled" defaultChecked={(map.get("estimateEnabled") || "true") === "true"} />{" "}
            estimateEnabled — when off, CYCLE_ESTIMATE skips and does not write or remove cycle stats
          </span>
        </label>
        <button className="btn btn-rose" type="submit">
          Save settings
        </button>
      </form>
    </div>
  );
}
