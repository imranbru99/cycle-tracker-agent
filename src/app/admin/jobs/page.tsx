import Link from "next/link";
import { SavedNote } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime, one } from "@/lib/format";
import { enqueueEstimate, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("jobs.read");
  const query = await searchParams;
  const [jobs, people] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: { select: { name: true } } } }),
    prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" } }),
  ]);
  const processed = one(query.processed);
  return (
    <div>
      <p className="kicker">Jobs</p>
      <h1>CYCLE_ESTIMATE queue</h1>
      <SavedNote
        flag={one(query.saved)}
        text={
          processed
            ? `Queue ran. Processed ${processed}, completed ${one(query.completed)}, failed ${one(query.failed)}.`
            : "The queue was updated."
        }
      />
      <div className="split">
        <form className="panel fields" action={processJobs}>
          <h2>Run due jobs</h2>
          <p className="muted">Pending jobs whose run time has arrived. A skipped estimate still completes the job.</p>
          <button className="btn btn-rose" type="submit">
            Process due jobs
          </button>
        </form>
        <form className="panel fields" action={enqueueEstimate}>
          <h2>Enqueue a margin</h2>
          <label>
            Person
            <select name="userId">
              {people.map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
            </select>
          </label>
          <button className="btn" type="submit">
            Queue CYCLE_ESTIMATE
          </button>
        </form>
      </div>
      <table className="margin-table">
        <thead>
          <tr>
            <th>Type</th>
            <th>Status</th>
            <th>When</th>
            <th>By</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>
                <Link href={`/admin/jobs/${job.id}`}>{job.type}</Link>
              </td>
              <td>
                {job.status}
                {job.lastError ? <div className="muted">{job.lastError}</div> : null}
              </td>
              <td>{formatDayTime(job.runAt)}</td>
              <td>{job.createdBy?.name || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
