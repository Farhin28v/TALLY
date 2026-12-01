const pad = (n: number) => String(n).padStart(2, "0");

// Date -> "2026-11-27" (local time)
export function toISODate(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// "2026-11-27" -> Date
export function fromISODate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// Date -> "2026-11"
export function toMonthKey(d: Date) {
  return toISODate(d).slice(0, 7);
}

// "2026-11", -1 -> "2026-10"
export function shiftMonth(monthKey: string, delta: number) {
  const [y, m] = monthKey.split("-").map(Number);
  return toMonthKey(new Date(y, m - 1 + delta, 1));
}

// "2026-11" -> "November 2026"
export function formatMonthLabel(monthKey: string) {
  const [y, m] = monthKey.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });
}

// "2026-11-27" -> "Today" / "Yesterday" / "Tue, 25 Nov"
export function formatDayLabel(iso: string) {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (iso === toISODate(today)) return "Today";
  if (iso === toISODate(yesterday)) return "Yesterday";
  return fromISODate(iso).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}
