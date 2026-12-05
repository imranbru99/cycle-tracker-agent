import { writeAudit } from "@/lib/audit";
import { buildCycleBook, estimateSentence, isoDate } from "@/lib/cycle";
import { prisma } from "@/lib/db";
import { estimateEnabled } from "@/lib/settings";

export function parseEstimatePayload(payload: string) {
  let parsed: { userId?: string };
  try {
    parsed = JSON.parse(payload) as { userId?: string };
  } catch {
    throw new Error("Job payload is not valid JSON.");
  }
  if (!parsed.userId || typeof parsed.userId !== "string") {
    throw new Error("Job payload is missing userId.");
  }
  return { userId: parsed.userId };
}

export async function applyCycleEstimate(userId: string, actorId: string | null) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error("That account is no longer on this install.");

  if (!(await estimateEnabled())) {
    const detail = `Skipped CYCLE_ESTIMATE for ${user.email} because estimateEnabled is off. No cycle stats were written or removed.`;
    await writeAudit(actorId, "estimate.skip", "CycleStat", userId, detail);
    return detail;
  }

  const starts = await prisma.periodStart.findMany({
    where: { userId },
    orderBy: { startedOn: "asc" },
  });
  const book = buildCycleBook(starts.map((start) => start.startedOn));
  const previous = await prisma.cycleStat.findFirst({ where: { userId, estimate: true } });

  await prisma.cycleStat.deleteMany({ where: { userId } });

  if (book.measured.length) {
    await prisma.cycleStat.createMany({
      data: book.measured.map((gap) => ({
        userId,
        earlierOn: gap.earlierOn,
        laterOn: gap.laterOn,
        lengthDays: gap.lengthDays,
        estimate: false,
        sampleSize: 0,
        detail: `Measured cycle length: ${gap.lengthDays} days from ${isoDate(gap.earlierOn)} to ${isoDate(gap.laterOn)}. This is the count of calendar days between two start dates.`,
      })),
    });
  }

  if (book.estimate) {
    const sentence = estimateSentence(book.estimate);
    await prisma.cycleStat.create({
      data: {
        userId,
        earlierOn: book.estimate.earlierOn,
        laterOn: book.estimate.laterOn,
        lengthDays: book.estimate.lengthDays,
        estimate: true,
        sampleSize: book.estimate.sampleSize,
        detail: sentence,
      },
    });
  }

  const filed = book.estimate
    ? `estimate ${book.estimate.lengthDays} days from ${book.estimate.sampleSize} gap${book.estimate.sampleSize === 1 ? "" : "s"}, window ${isoDate(book.estimate.laterOn)}`
    : "no estimate, because fewer than two start dates are on record";
  const detail = `CYCLE_ESTIMATE for ${user.email}. ${starts.length} start date${starts.length === 1 ? "" : "s"}, ${book.measured.length} measured gap${book.measured.length === 1 ? "" : "s"}. Filed ${filed}.`;
  await writeAudit(actorId, "estimate.write", "CycleStat", userId, detail);

  const changed =
    !!book.estimate &&
    (!previous ||
      previous.lengthDays !== book.estimate.lengthDays ||
      previous.laterOn.getTime() !== book.estimate.laterOn.getTime() ||
      previous.sampleSize !== book.estimate.sampleSize);

  if (changed && book.estimate && user.notifyOnEstimate && user.active) {
    await prisma.notification.create({
      data: {
        userId,
        title: "A next-window estimate was filed",
        body: `${estimateSentence(book.estimate)} Window date ${isoDate(book.estimate.laterOn)}, counted from the latest start on ${isoDate(book.estimate.earlierOn)}.`,
      },
    });
  }

  return detail;
}
