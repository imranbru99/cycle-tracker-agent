import { StartForm } from "@/components/forms";
import { activePeople } from "@/lib/access";
import { isoDate } from "@/lib/cycle";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New start" };

export default async function AdminNewStartPage() {
  const actor = await requirePermission("starts.write.all");
  const owners = await activePeople();
  return (
    <div>
      <p className="kicker">Starts</p>
      <h1>Log a start for someone</h1>
      <StartForm owners={owners} canAssign defaultOwnerId={actor.id} defaultDate={isoDate(new Date())} surface="admin" />
    </div>
  );
}
