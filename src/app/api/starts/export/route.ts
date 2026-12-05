import { NextResponse } from "next/server";
import { seesAllStarts } from "@/lib/access";
import { buildCycleBook, isoDate } from "@/lib/cycle";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required", { status: 401 });
  const url = new URL(request.url);
  const scope = url.searchParams.get("scope") || "own";
  const where: { userId?: string } = {};
  if (scope === "all") {
    if (!can(user, "export.starts") && !seesAllStarts(user)) {
      return new NextResponse("Not allowed", { status: 403 });
    }
  } else {
    where.userId = user.id;
  }
  const rows = await prisma.periodStart.findMany({
    where,
    include: { user: { select: { id: true, name: true, email: true } } },
    orderBy: [{ startedOn: "asc" }],
  });
  const byUser = new Map<string, typeof rows>();
  for (const row of rows) {
    const list = byUser.get(row.userId) ?? [];
    list.push(row);
    byUser.set(row.userId, list);
  }
  const gapByStart = new Map<string, number>();
  for (const list of byUser.values()) {
    const book = buildCycleBook(list.map((row) => row.startedOn));
    for (const gap of book.measured) {
      const closer = list.find((row) => row.startedOn.getTime() === gap.laterOn.getTime());
      if (closer) gapByStart.set(closer.id, gap.lengthDays);
    }
  }
  const csv = toCsv([
    ["started_on", "note", "days_since_previous_start", "person", "email"],
    ...rows.map((row) => [
      isoDate(row.startedOn),
      row.note,
      gapByStart.get(row.id) ?? "",
      row.user.name,
      row.user.email,
    ]),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="cycle-margin-starts.csv"',
    },
  });
}
