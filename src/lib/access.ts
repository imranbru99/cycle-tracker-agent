import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import type { SessionUser } from "@/lib/types";
import type { Prisma } from "@prisma/client";

export function seesAllStarts(user: SessionUser) {
  return can(user, "starts.read.all");
}

export function canWriteAll(user: SessionUser) {
  return can(user, "starts.write.all");
}

export function canWriteStarts(user: SessionUser) {
  return can(user, "starts.write.own") || can(user, "starts.write.all");
}

export function canReadStarts(user: SessionUser) {
  return can(user, "starts.read.own") || can(user, "starts.read.all");
}

export function startWhere(user: SessionUser): Prisma.PeriodStartWhereInput {
  return seesAllStarts(user) ? {} : { userId: user.id };
}

export function statWhere(user: SessionUser): Prisma.CycleStatWhereInput {
  return seesAllStarts(user) ? {} : { userId: user.id };
}

export function canEditStart(user: SessionUser, ownerId: string) {
  if (canWriteAll(user)) return true;
  return can(user, "starts.write.own") && user.id === ownerId;
}

export function canViewStart(user: SessionUser, ownerId: string) {
  if (seesAllStarts(user)) return true;
  return can(user, "starts.read.own") && user.id === ownerId;
}

export async function resolveOwnerId(actor: SessionUser, requested: string) {
  if (!canWriteAll(actor)) return actor.id;
  const id = requested || actor.id;
  const owner = await prisma.user.findFirst({ where: { id, active: true } });
  return owner?.id ?? null;
}

export async function activePeople() {
  return prisma.user.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
}
