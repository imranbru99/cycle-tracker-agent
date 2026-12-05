import { NextResponse } from "next/server";
import { seesAllStarts } from "@/lib/access";
import { isoDate } from "@/lib/cycle";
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
  const rows = await prisma.cycleStat.findMany({
    where,
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ estimate: "asc" }, { earlierOn: "asc" }],
  });
  const csv = toCsv([
    ["kind", "length_days", "estimate", "from", "to_or_window", "sample_size", "detail", "person", "email"],
    ...rows.map((row) => [
      row.estimate ? "estimate" : "measured",
      row.lengthDays,
      row.estimate ? "yes" : "no",
      isoDate(row.earlierOn),
      isoDate(row.laterOn),
      row.sampleSize,
      row.detail,
      row.user.name,
      row.user.email,
    ]),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="cycle-margin-cycles.csv"',
    },
  });
}
