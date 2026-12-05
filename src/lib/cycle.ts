import { GAP_WINDOW } from "@/lib/copy";
import type { MeasuredGap, WindowEstimate } from "@/lib/types";

export function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, days: number) {
  const next = startOfDay(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function isoDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isoMonth(date: Date) {
  return isoDate(date).slice(0, 7);
}

export function parseDay(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

export function parseMonth(value: string) {
  const match = /^(\d{4})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return null;
  return new Date(year, month - 1, 1);
}

export function daysBetween(earlier: Date, later: Date) {
  const from = startOfDay(earlier).getTime();
  const to = startOfDay(later).getTime();
  return Math.round((to - from) / 86400000);
}

export function uniqueDays(dates: Date[]) {
  const sorted = dates.map((date) => startOfDay(date)).sort((a, b) => a.getTime() - b.getTime());
  const unique: Date[] = [];
  for (const date of sorted) {
    const last = unique[unique.length - 1];
    if (!last || last.getTime() !== date.getTime()) unique.push(date);
  }
  return unique;
}

export function buildCycleBook(dates: Date[]): { measured: MeasuredGap[]; estimate: WindowEstimate | null } {
  const days = uniqueDays(dates);
  const measured: MeasuredGap[] = [];
  for (let index = 1; index < days.length; index += 1) {
    measured.push({
      earlierOn: days[index - 1],
      laterOn: days[index],
      lengthDays: daysBetween(days[index - 1], days[index]),
    });
  }
  if (measured.length === 0) return { measured, estimate: null };

  const sample = measured.slice(-GAP_WINDOW);
  const samples = sample.map((gap) => gap.lengthDays);
  const exactMean = samples.reduce((sum, length) => sum + length, 0) / samples.length;
  const lengthDays = Math.round(exactMean);
  const last = days[days.length - 1];
  return {
    measured,
    estimate: {
      earlierOn: last,
      laterOn: addDays(last, lengthDays),
      lengthDays,
      exactMean,
      sampleSize: samples.length,
      samples,
    },
  };
}

export function monthCells(anchor: Date) {
  const year = anchor.getFullYear();
  const month = anchor.getMonth();
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  const cells: Array<Date | null> = [];
  for (let index = 0; index < offset; index += 1) cells.push(null);
  for (let day = 1; day <= count; day += 1) cells.push(new Date(year, month, day));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function sameDay(a: Date, b: Date) {
  return startOfDay(a).getTime() === startOfDay(b).getTime();
}

export function formatMean(value: number) {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

export function estimateSentence(estimate: WindowEstimate) {
  const listed = estimate.samples.join(", ");
  const scope =
    estimate.sampleSize >= GAP_WINDOW
      ? `the last ${GAP_WINDOW} gaps (${listed})`
      : `${estimate.sampleSize} recorded gap${estimate.sampleSize === 1 ? "" : "s"} (${listed}), which is fewer than three`;
  return `Next-window estimate: ${estimate.lengthDays} days, the average of ${scope}. Exact mean ${formatMean(estimate.exactMean)}, rounded to the nearest whole day. This is an estimate, not a diagnosis and not fertility advice.`;
}
