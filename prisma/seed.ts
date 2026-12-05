import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/db";
import { addDays, buildCycleBook, isoDate, startOfDay } from "../src/lib/cycle";
import { processDueJobs } from "../src/lib/jobs";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

async function main() {
  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.cycleStat.deleteMany();
  await prisma.periodStart.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Cycle Margin install, including role permissions, account deletion, the estimateEnabled flag, and every margin.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Studio desk. Edit start dates, run CYCLE_ESTIMATE, and manage the journal. Cannot edit roles or delete accounts.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Personal margin. Log your own period start dates and optional notes, and read your own cycle lengths and estimate.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const staffKeys = (
    await prisma.rolePermission.findMany({
      where: { roleId: staffRole.id },
      include: { permission: true },
    })
  ).map((row) => row.permission.key);
  if (staffKeys.includes("users.delete") || staffKeys.includes("roles.write")) {
    throw new Error("Staff must not receive users.delete or roles.write.");
  }

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@cyclemargin.test",
      passwordHash: adminHash,
      name: "Mara Ellison",
      phone: "01225 000 410",
      address: "14 Rose Walk, Bath",
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@cyclemargin.test",
      passwordHash: staffHash,
      name: "Jules Harlow",
      phone: "01225 000 414",
      address: "14 Rose Walk, Bath",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@cyclemargin.test",
      passwordHash: userHash,
      name: "Rowan Hale",
      phone: "01225 000 418",
      address: "6 Warm Lane, Bath",
      roleId: userRole.id,
    },
  });

  const today = startOfDay(new Date());
  const dates = [addDays(today, -84), addDays(today, -56), addDays(today, -26), today];
  const notes = [
    "First line in the margin. No earlier start is on this account.",
    "",
    "Noted the morning it began, after a train day. The note is only a reminder of the date.",
    "Latest start. The next window will be an average of the three gaps, labeled an estimate.",
  ];
  const preview = buildCycleBook(dates);
  if (preview.measured.map((gap) => gap.lengthDays).join(",") !== "28,30,26") {
    throw new Error(`Seed gaps were ${preview.measured.map((gap) => gap.lengthDays).join(",")}, expected 28,30,26.`);
  }
  if (!preview.estimate || preview.estimate.lengthDays !== 28 || preview.estimate.sampleSize !== 3) {
    throw new Error("Seed preview did not average the last three gaps to 28 days.");
  }

  for (let index = 0; index < dates.length; index += 1) {
    await prisma.periodStart.create({
      data: { userId: member.id, startedOn: dates[index], note: notes[index] },
    });
  }

  await prisma.job.create({
    data: {
      type: "CYCLE_ESTIMATE",
      payload: JSON.stringify({ userId: member.id }),
      status: "pending",
      createdById: admin.id,
    },
  });
  await processDueJobs();

  const stats = await prisma.cycleStat.findMany({ where: { userId: member.id } });
  const measured = stats.filter((row) => !row.estimate).map((row) => row.lengthDays).sort((a, b) => a - b);
  const estimate = stats.find((row) => row.estimate);
  if (measured.join(",") !== "26,28,30") {
    throw new Error(`Filed lengths were ${measured.join(",")}, expected 26, 28, and 30.`);
  }
  if (!estimate || estimate.lengthDays !== 28 || estimate.sampleSize !== 3) {
    throw new Error("Filed estimate was not 28 days from 3 gaps.");
  }
  if (estimate.laterOn.getTime() !== addDays(today, 28).getTime()) {
    throw new Error("Filed window date does not match the latest start plus 28 days.");
  }
  if (!/estimate/i.test(estimate.detail) || !/not a diagnosis/i.test(estimate.detail) || !/not fertility advice/i.test(estimate.detail)) {
    throw new Error("Estimate detail must say it is an estimate, not a diagnosis, and not fertility advice.");
  }
  const notices = await prisma.notification.count({ where: { userId: member.id } });
  if (notices < 1) throw new Error("Expected a notice when the estimate was filed.");

  await prisma.setting.create({ data: { key: "estimateEnabled", value: "false" } });
  const beforeSkip = await prisma.cycleStat.count({ where: { userId: member.id } });
  await prisma.job.create({
    data: {
      type: "CYCLE_ESTIMATE",
      payload: JSON.stringify({ userId: member.id }),
      status: "pending",
      createdById: admin.id,
    },
  });
  await processDueJobs();
  const afterSkip = await prisma.cycleStat.count({ where: { userId: member.id } });
  if (afterSkip !== beforeSkip) throw new Error("A skipped CYCLE_ESTIMATE must not write or remove cycle stats.");
  const skip = await prisma.job.findFirst({
    where: { status: "completed", result: { contains: "estimateEnabled is off" } },
  });
  if (!skip) throw new Error("Expected the job to record a skip while estimateEnabled is off.");
  await prisma.setting.update({ where: { key: "estimateEnabled" }, data: { value: "true" } });

  await prisma.job.create({
    data: {
      type: "CYCLE_ESTIMATE",
      payload: "{",
      status: "failed",
      attempts: 1,
      lastError: "Job payload is not valid JSON.",
      createdById: admin.id,
    },
  });
  await prisma.job.create({
    data: {
      type: "CYCLE_ESTIMATE",
      payload: JSON.stringify({ userId: member.id }),
      status: "pending",
      runAt: addDays(new Date(), 2),
      createdById: admin.id,
    },
  });

  const startCount = await prisma.periodStart.count();
  if (startCount !== 4) throw new Error(`Expected four start dates, found ${startCount}.`);

  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      action: "margin.seed",
      entity: "PeriodStart",
      detail: `Seeded four start dates for ${member.email} ending ${isoDate(today)}, then filed a 28-day estimate.`,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Cycle Margin" },
      { key: "supportEmail", value: "hello@cyclemargin.test" },
      { key: "bookName", value: "Personal margin" },
    ],
  });

  await prisma.blogPost.create({
    data: {
      slug: "what-a-start-date-is",
      title: "What a start date is in Cycle Margin",
      excerpt: "A start date is the calendar day you choose to remember. The note beside it is optional, and it is not a symptom score.",
      authorName: "Mara Ellison",
      published: true,
      content: article([
        "Cycle Margin asks for one thing first: the day a period started. You pick that day on a calendar. If you want a reminder, you can write a short note. If you do not, leave the note empty. The row is still a start date.",
        "The book does not ask how you felt, what you took, or what you hope will happen next. Those questions belong somewhere else. A margin is a narrow place for a date.",
        "One start date does not create a cycle length. The length appears when a second date is logged, because a length is the number of days between two starts. Until then the window page says there is nothing to average.",
      ]),
    },
  });
  await prisma.blogPost.create({
    data: {
      slug: "days-between-starts",
      title: "How a gap becomes a cycle length",
      excerpt: "Sort the dates. Count the calendar days from one start to the next. That count is the cycle length. You do not type it.",
      authorName: "Jules Harlow",
      published: true,
      content: article([
        "Take two start dates for the same person. Put the earlier one first. The cycle length is the number of calendar days from that day to the later day. A start on the 2nd and the next start on the 30th is 28 days. The same day cannot be entered twice.",
        "Every pair of neighbors becomes one measured row when CYCLE_ESTIMATE runs and estimateEnabled is on. The row stores lengthDays and leaves the estimate flag off, because the length was counted from dates you logged.",
        "A very long gap is still a count of days. Cycle Margin does not label it as a problem, and it does not suggest what to do about it. The number is the number.",
      ]),
    },
  });
  await prisma.blogPost.create({
    data: {
      slug: "the-window-is-an-estimate",
      title: "Why the next window is labeled an estimate",
      excerpt: "The next window averages the last three cycle lengths and rounds to a whole day. The label is part of the result.",
      authorName: "Rowan Hale",
      published: true,
      content: article([
        "When three or more gaps exist, the estimate uses the latest three only. Add them, divide by three, and round to the nearest whole day. A half rounds away from zero. Add that whole number to the latest start date. The result is a future day on the calendar.",
        "If only one or two gaps exist, the average uses those and the page says fewer than three were available. The word on the row is still estimate. It is not a diagnosis and it is not fertility advice. Cycle Margin does not offer medical treatment.",
        "The estimateEnabled flag can pause the job. While it is off, CYCLE_ESTIMATE records a skip and does not write or remove cycle stats. The window page still shows the live arithmetic from the dates, with the same label.",
      ]),
    },
  });
  await prisma.blogPost.create({
    data: {
      slug: "draft-on-the-flag",
      title: "A note about the studio flag",
      excerpt: "Draft kept in the studio until the wording of the flag sentence is settled.",
      authorName: "Mara Ellison",
      published: false,
      content: article([
        "This draft explains that estimateEnabled is a studio switch. It is not published, so the public journal does not show it yet. The settings page already describes the same switch.",
      ]),
    },
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Priya Sen",
        role: "Studio archivist",
        quote: "I write the first day in the margin and stop trying to remember it later. The note can stay blank.",
        sortOrder: 1,
      },
      {
        name: "Elena Voss",
        role: "Ceramicist",
        quote: "The average of my last three gaps sits on the page as an estimate. I treat it as a calendar hint, nothing more.",
        sortOrder: 2,
      },
      {
        name: "Chris Adeyemi",
        role: "Household coordinator",
        quote: "Staff can keep the book without being able to delete an account. That split is why we use the studio seat.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Personal margin",
        price: "£0",
        period: "per month",
        description: "Your own start dates, optional notes, and a CSV of your margin.",
        features: "Own start dates|Own cycle lengths|Own estimate, labeled as an estimate|CSV of your rows",
        sortOrder: 1,
      },
      {
        name: "Studio seat",
        price: "£9",
        period: "per month",
        description: "Desk tools for a small shared install. Staff still cannot edit roles or delete accounts.",
        features: "Everything in Personal|Read every margin|Run CYCLE_ESTIMATE|Journal editing",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Archive desk",
        price: "£18",
        period: "per month",
        description: "The studio seat plus the media register and a longer audit view. The estimate does not change.",
        features: "Everything in Studio|Media register|Audit trail|Export every margin",
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Rose rule",
        path: "/marks/rose-rule.svg",
        mime: "image/svg+xml",
        note: "The vertical margin line used in the mark. Rose on warm gray.",
      },
      {
        name: "Estimate chip",
        path: "/marks/estimate-chip.svg",
        mime: "image/svg+xml",
        note: "The word estimate, drawn so a window day is not mistaken for a logged start.",
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Imran Ahmed",
      email: "me@imrandev.bd",
      subject: "Software contact for this install",
      message: "Questions about Cycle Margin the software can come to this address. Please do not send medical history. The book does not give treatment advice.",
      userId: admin.id,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
