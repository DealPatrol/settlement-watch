import type { Metadata } from "next";
import { SettlementCard } from "@/components/SettlementCard";
import { closedSettlements, openSettlements } from "@/lib/settlements";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Open class-action settlements",
  description: `Browse open U.S. class-action settlements listed on ${SITE_NAME}, with official claim links, deadlines, payouts, and proof required.`,
};

export default function SettlementsPage() {
  const open = openSettlements();
  const closed = closedSettlements();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="display text-4xl font-semibold">Open settlements</h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        Each page cites the official claims administrator. Confirm every fact there before you file.
        Filing is free.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {open.map((s) => (
          <SettlementCard key={s.slug} s={s} />
        ))}
      </div>
      {closed.length > 0 ? (
        <div className="mt-14">
          <h2 className="display text-2xl font-semibold">Recently passed deadlines</h2>
          <p className="mt-1 text-sm text-ink-soft">
            Left here for reference. Do not file unless the official site still says claims are open.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {closed.map((s) => (
              <SettlementCard key={s.slug} s={s} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
