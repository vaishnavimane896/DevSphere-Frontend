// Lightweight relative-time formatter (no date-fns dependency needed).
// timeAgo("2024-06-01T12:00:00Z") -> "3 months ago"
export function timeAgo(input) {
  const date = input instanceof Date ? input : new Date(input);
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 5) return "just now";

  const units = [
    { label: "year", secs: 31536000 },
    { label: "month", secs: 2592000 },
    { label: "week", secs: 604800 },
    { label: "day", secs: 86400 },
    { label: "hour", secs: 3600 },
    { label: "minute", secs: 60 },
    { label: "second", secs: 1 },
  ];

  for (const unit of units) {
    const value = Math.floor(seconds / unit.secs);
    if (value >= 1) return `${value} ${unit.label}${value > 1 ? "s" : ""} ago`;
  }
  return "just now";
}

// A booked slot is stored as an ISO timestamp; older bookings may still hold plain text, which is shown as is.
export function formatSlot(slot) {
  const date = new Date(slot);
  if (!slot || Number.isNaN(date.getTime()) || !/\d{4}-\d{2}-\d{2}T/.test(String(slot))) return slot;
  return date.toLocaleString(undefined, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
}
