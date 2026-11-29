import { daysUntil, formatDeadline } from "@/lib/settlements";

export function DeadlineBadge({ iso, compact = false }: { iso: string; compact?: boolean }) {
  const days = daysUntil(iso);
  const label = formatDeadline(iso);
  let tone = "bg-forest/10 text-forest";
  let prefix = days === 0 ? "Deadline today · " : days === 1 ? "Tomorrow · " : `${days} days left · `;
  if (days < 0) {
    tone = "bg-ink/10 text-ink-soft";
    prefix = "Deadline passed · ";
  } else if (days <= 7) {
    tone = "bg-danger/10 text-danger";
  } else if (days <= 30) {
    tone = "bg-gold/15 text-gold";
  }
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>
      {compact ? (days < 0 ? "Closed" : days === 0 ? "Today" : `${days}d left`) : `${prefix}${label}`}
    </span>
  );
}
