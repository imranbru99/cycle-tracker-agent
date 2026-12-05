import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { StartTable } from "@/components/start-table";
import { seesAllStarts, startWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requireUser } from "@/server/session";
import { SavedNote } from "@/components/bits";

export const metadata = { title: "Start dates" };

export default async function StartsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const q = one(query.q).trim();
  const rows = await prisma.periodStart.findMany({
    where: {
      ...startWhere(user),
      ...(q
        ? {
            OR: [{ note: { contains: q } }, { user: { name: { contains: q } } }, { user: { email: { contains: q } } }],
          }
        : {}),
    },
    include: { user: { select: { name: true, email: true } } },
    orderBy: { startedOn: "desc" },
  });

  return (
    <div>
      <PageIntro
        kicker="Start dates"
        title="Days a period started"
        lede="Each row is a calendar date. The note is optional. Cycle length is not typed here."
      />
      <SavedNote flag={one(query.saved)} text="The margin was updated." />
      <div className="row-actions">
        <form className="row-actions" action="/starts">
          <label>
            Search notes or names
            <input name="q" defaultValue={q} />
          </label>
          <button className="btn" type="submit">
            Search
          </button>
        </form>
        <Link className="btn btn-rose" href="/starts/new">
          Log a start
        </Link>
      </div>
      <StartTable rows={rows} hrefBase="/starts" showPerson={seesAllStarts(user)} />
    </div>
  );
}
