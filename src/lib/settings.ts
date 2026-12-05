import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function estimateEnabled() {
  return (await getSetting("estimateEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, bookName] = await Promise.all([
    getSetting("companyName", "Cycle Margin"),
    getSetting("supportEmail", "hello@cyclemargin.test"),
    getSetting("bookName", "Personal margin"),
  ]);
  return { companyName, supportEmail, bookName };
}
