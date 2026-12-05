export const PERMISSIONS = [
  {
    key: "starts.read.own",
    name: "Read own starts",
    description: "View the signed-in person's period start dates, notes, and cycle stats.",
  },
  {
    key: "starts.write.own",
    name: "Edit own starts",
    description: "Add, update, and remove the signed-in person's start dates.",
  },
  {
    key: "starts.read.all",
    name: "Read every margin",
    description: "View start dates and cycle stats for every person on this install.",
  },
  {
    key: "starts.write.all",
    name: "Edit every margin",
    description: "Add, update, and remove start dates for any person.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names, contact details, and roles.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its margin book. Admins only.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the CYCLE_ESTIMATE queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due CYCLE_ESTIMATE jobs and enqueue a person's margin.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change margin settings, including the estimateEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing tiers, quotes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.starts",
    name: "Export every margin",
    description: "Download a CSV of every person's start dates and cycle stats.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["starts.read.own", "starts.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}
