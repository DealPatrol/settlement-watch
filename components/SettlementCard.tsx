import Link from "next/link";
import type { Settlement } from "@/lib/settlements";
import { DeadlineBadge } from "./DeadlineBadge";

export function SettlementCard({ s }: { s: Settlement }) {
  return (
    <article className="flex flex-col rounded-2xl border border-rule bg-card p-5 shadow-[0_1px_0_rgba(20,35,28,0.04)]">
      <div className="flex flex-wrap items-center gap-2">
        <DeadlineBadge iso={s.deadline} compact />
        <span className="text-xs font-medium uppercase tracking-wide text-ink-soft">{s.category}</span>
      </div>
      <h3 className="display mt-3 text-xl font-semibold leading-snug">
        <Link href={`/settlements/${s.slug}`} className="hover:text-forest">
          {s.name}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">{s.summary}</p>
      <p className="mt-3 text-sm">
        <span className="font-semibold">Payout: </span>
        <span className="text-ink-soft">{s.payout}</span>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href={`/settlements/${s.slug}`} className="btn btn-ghost text-sm py-2">
          Who qualifies
        </Link>
        <a
          href={s.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-official text-sm py-2"
        >
          Official claim site
        </a>
      </div>
    </article>
  );
}
