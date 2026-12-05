"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEditStart, canWriteAll, canWriteStarts, resolveOwnerId } from "@/lib/access";
import { writeAudit } from "@/lib/audit";
import { isoDate } from "@/lib/cycle";
import { prisma } from "@/lib/db";
import { enqueueCycleEstimate } from "@/lib/jobs";
import type { FormState } from "@/lib/types";
import { parseStart } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refresh() {
  revalidatePath("/dashboard");
  revalidatePath("/starts");
  revalidatePath("/cycles");
  revalidatePath("/window");
  revalidatePath("/calendar");
  revalidatePath("/span");
  revalidatePath("/recent");
  revalidatePath("/notes");
  revalidatePath("/admin");
  revalidatePath("/admin/starts");
  revalidatePath("/admin/cycles");
  revalidatePath("/admin/charts");
}

export async function saveStart(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!canWriteStarts(actor)) return { error: "Your role cannot write start dates." };

  const parsed = parseStart(formData);
  if (!parsed.ok) return { error: parsed.error };

  const id = String(formData.get("id") || "");
  const surface = formData.get("surface") === "admin" ? "admin" : "desk";
  const ownerId = await resolveOwnerId(actor, String(formData.get("ownerId") || ""));
  if (!ownerId) return { error: "Choose a person who has an active account." };

  const data = {
    startedOn: parsed.data.startedOn,
    note: parsed.data.note,
  };

  try {
    if (id) {
      const existing = await prisma.periodStart.findUnique({ where: { id } });
      if (!existing) return { error: "That start date is no longer in the margin." };
      if (!canEditStart(actor, existing.userId)) return { error: "You can edit only your own start dates." };
      const userId = canWriteAll(actor) ? ownerId : existing.userId;
      await prisma.periodStart.update({ where: { id }, data: { ...data, userId } });
      await writeAudit(actor.id, "start.update", "PeriodStart", id, `Updated ${isoDate(data.startedOn)}.`);
      await enqueueCycleEstimate(userId, actor.id);
      if (userId !== existing.userId) await enqueueCycleEstimate(existing.userId, actor.id);
      refresh();
      redirect(surface === "admin" ? `/admin/starts/${id}?saved=1` : `/starts/${id}?saved=1`);
    }

    const created = await prisma.periodStart.create({ data: { ...data, userId: ownerId } });
    await writeAudit(actor.id, "start.create", "PeriodStart", created.id, `Wrote ${isoDate(data.startedOn)}.`);
    await enqueueCycleEstimate(ownerId, actor.id);
    refresh();
    redirect(surface === "admin" ? `/admin/starts/${created.id}?saved=1` : `/starts/${created.id}?saved=1`);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "That day already has a start date. Open it if you want to change the note." };
    }
    throw error;
  }
}

export async function deleteStart(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const surface = formData.get("surface") === "admin" ? "admin" : "desk";
  const back = surface === "admin" ? `/admin/starts/${id}` : `/starts/${id}`;
  if (formData.get("confirm") !== "on") redirect(`${back}?error=confirm`);
  const existing = await prisma.periodStart.findUnique({ where: { id } });
  if (!existing) redirect(surface === "admin" ? "/admin/starts" : "/starts");
  if (!canEditStart(actor, existing.userId)) redirect("/forbidden");
  await prisma.periodStart.delete({ where: { id } });
  await writeAudit(actor.id, "start.delete", "PeriodStart", id, `Removed ${isoDate(existing.startedOn)}.`);
  await enqueueCycleEstimate(existing.userId, actor.id);
  refresh();
  redirect(surface === "admin" ? "/admin/starts?saved=1" : "/starts?saved=1");
}
