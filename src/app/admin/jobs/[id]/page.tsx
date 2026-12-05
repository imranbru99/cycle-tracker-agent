import { notFound } from "next/navigation";
import { SavedNote } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime, one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Job" };

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <div>
      <p className="kicker">{job.status}</p>
      <h1>{job.type}</h1>
      <SavedNote flag={one(query.saved)} text="Job queued." />
      <section className="panel">
        <p>Attempts: {job.attempts}</p>
        <p>Run at: {formatDayTime(job.runAt)}</p>
        <p>Created by: {job.createdBy?.name || "Unknown"}</p>
        <h2>Payload</h2>
        <pre>{job.payload}</pre>
        <h2>Result</h2>
        <p>{job.result || "No result yet."}</p>
        {job.lastError ? <p className="note-bad">{job.lastError}</p> : null}
      </section>
    </div>
  );
}
