import { startWhere } from "@/lib/access";
import { buildCycleBook } from "@/lib/cycle";
import { prisma } from "@/lib/db";
import type { SessionUser } from "@/lib/types";

export async function marginBooks(user: SessionUser) {
  const starts = await prisma.periodStart.findMany({
    where: startWhere(user),
    include: { user: { select: { id: true, name: true, email: true } } },
    orderBy: [{ startedOn: "asc" }],
  });
  const groups = new Map<string, { person: { id: string; name: string; email: string }; starts: typeof starts }>();
  for (const start of starts) {
    const current = groups.get(start.userId);
    if (current) current.starts.push(start);
    else groups.set(start.userId, { person: start.user, starts: [start] });
  }
  return [...groups.values()].map((group) => ({
    ...group,
    book: buildCycleBook(group.starts.map((start) => start.startedOn)),
  }));
}
