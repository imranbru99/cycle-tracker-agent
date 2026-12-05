import { PageIntro } from "@/components/bits";
import { StartForm } from "@/components/forms";
import { activePeople, canWriteAll } from "@/lib/access";
import { isoDate } from "@/lib/cycle";
import { requireUser } from "@/server/session";

export const metadata = { title: "Log a start" };

export default async function NewStartPage() {
  const user = await requireUser();
  const owners = canWriteAll(user) ? await activePeople() : [];
  return (
    <div>
      <PageIntro
        kicker="Log a start"
        title="Write the day it started"
        lede="Choose the calendar date. Add a note only if you want a reminder beside it. A future date is refused."
      />
      <StartForm
        owners={owners}
        canAssign={canWriteAll(user)}
        defaultOwnerId={user.id}
        defaultDate={isoDate(new Date())}
        surface="desk"
      />
    </div>
  );
}
