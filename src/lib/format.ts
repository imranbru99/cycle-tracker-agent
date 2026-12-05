export function formatDay(date: Date) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

export function formatDayTime(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatMonth(date: Date) {
  return new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(date);
}

export function one(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export function errorText(code: string | undefined) {
  if (!code) return "";
  const known: Record<string, string> = {
    confirm: "Tick the confirm box before removing that row.",
    self: "You cannot delete the account you are signed in with.",
    "last-admin": "Keep at least one active admin.",
    description: "Describe the role in at least a short sentence.",
    email: "Enter a valid support email.",
    person: "Choose an active account.",
    start: "Choose a start date that is still in the margin.",
    fields: "Check the fields and try again.",
    forbidden: "Staff cannot change roles or delete accounts.",
  };
  return known[code] ?? "That action could not be completed.";
}

export function featuresOf(value: string) {
  return value
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);
}
