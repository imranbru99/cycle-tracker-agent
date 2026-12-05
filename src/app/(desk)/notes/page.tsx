import { PageIntro } from "@/components/bits";
import { StartTable } from "@/components/start-table";
import { seesAllStarts, startWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notes" };

export default async function NotesPage() {
  const user = await requireUser();
  const rows = await prisma.periodStart.findMany({
    where: { ...startWhere(user), NOT: { note: "" } },
    include: { user: { select: { name: true, email: true } } },
    orderBy: { startedOn: "desc" },
  });
  return (
    <div>
      <PageIntro
        kicker="Notes"
        title="Starts that carry a reminder"
        lede="Blank notes stay on the start-date list and are left off this page. A note is not a symptom log."
      />
      <StartTable rows={rows} hrefBase="/starts" showPerson={seesAllStarts(user)} />
    </div>
  );
}
