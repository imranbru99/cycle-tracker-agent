import { notFound } from "next/navigation";
import { StartForm } from "@/components/forms";
import { activePeople } from "@/lib/access";
import { isoDate } from "@/lib/cycle";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit start" };

export default async function AdminEditStartPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("starts.write.all");
  const { id } = await params;
  const start = await prisma.periodStart.findUnique({ where: { id } });
  if (!start) notFound();
  const owners = await activePeople();
  return (
    <div>
      <p className="kicker">Starts</p>
      <h1>Edit a start date</h1>
      <StartForm
        start={{ id: start.id, startedOn: isoDate(start.startedOn), note: start.note, userId: start.userId }}
        owners={owners}
        canAssign
        defaultOwnerId={start.userId}
        defaultDate={isoDate(start.startedOn)}
        surface="admin"
      />
    </div>
  );
}
