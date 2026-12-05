import { notFound, redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { StartForm } from "@/components/forms";
import { activePeople, canEditStart, canWriteAll } from "@/lib/access";
import { isoDate } from "@/lib/cycle";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Edit start" };

export default async function EditStartPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const start = await prisma.periodStart.findUnique({ where: { id } });
  if (!start) notFound();
  if (!canEditStart(user, start.userId)) redirect("/forbidden");
  const owners = canWriteAll(user) ? await activePeople() : [];
  return (
    <div>
      <PageIntro kicker="Edit" title="Change a start date" lede="Saving queues CYCLE_ESTIMATE for this margin." />
      <StartForm
        start={{ id: start.id, startedOn: isoDate(start.startedOn), note: start.note, userId: start.userId }}
        owners={owners}
        canAssign={canWriteAll(user)}
        defaultOwnerId={start.userId}
        defaultDate={isoDate(start.startedOn)}
        surface="desk"
      />
    </div>
  );
}
