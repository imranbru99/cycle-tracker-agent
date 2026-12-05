import { EARLIEST_YEAR } from "@/lib/copy";
import { parseDay, startOfDay } from "@/lib/cycle";

export type StartInput = {
  startedOn: Date;
  note: string;
};

export function parseStart(formData: FormData): { ok: true; data: StartInput } | { ok: false; error: string } {
  const startedOn = parseDay(String(formData.get("startedOn") || ""));
  const note = String(formData.get("note") || "").trim().slice(0, 500);
  if (!startedOn) return { ok: false, error: "Enter the start date as a calendar day." };

  const today = startOfDay(new Date());
  if (startedOn.getTime() > today.getTime()) {
    return { ok: false, error: "A start date cannot be in the future." };
  }
  if (startedOn.getFullYear() < EARLIEST_YEAR) {
    return { ok: false, error: `Start dates are kept from ${EARLIEST_YEAR} onward.` };
  }

  return { ok: true, data: { startedOn, note } };
}

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "").trim().toLowerCase();
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "").trim().slice(0, max);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return "/dashboard";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/dashboard";
  return value;
}
