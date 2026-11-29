import Link from "next/link";
import { AlertForm } from "@/components/AlertForm";
import { SettlementCard } from "@/components/SettlementCard";
import { openSettlements } from "@/lib/settlements";
import { LAST_REVIEWED, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export default function HomePage() {
  const open = openSettlements();
  const closing = open.filter((s) => {
    const d = (Date.parse(s.deadline + "T23:59:59Z") - Date.now()) / 86_400_000;
    return d <= 14;
  });

  return (
    <div>
      <section className="border-b border-rule bg-[linear-gradient(180deg,#efe6d4_0%,#f4efe4_100%)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Free directory · Official claim links only
          </p>
          <h1 className="display mt-3 max-w-3xl text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl">
            Open class-action settlements you may qualify for
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{SITE_TAGLINE}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/quiz" className="btn btn-primary">
              Take the 60-second quiz
            </Link>
            <Link href="/settlements" className="btn btn-ghost">
              Browse {open.length} open settlements
            </Link>
          </div>
          <p className="mt-6 max-w-2xl text-sm text-ink-soft">
            Not legal advice. {SITE_NAME} is not affiliated with any court, defendant, or claims
            administrator. Facts last checked against official sites on {LAST_REVIEWED}.
          </p>
        </div>
      </section>

      {closing.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="display text-2xl font-semibold">Closing soon</h2>
          <p className="mt-1 text-sm text-ink-soft">Deadlines within the next two weeks.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {closing.map((s) => (
              <SettlementCard key={s.slug} s={s} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="display text-2xl font-semibold">All open settlements</h2>
            <p className="mt-1 text-sm text-ink-soft">Soonest deadline first.</p>
          </div>
          <Link href="/settlements" className="text-sm font-semibold text-forest hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {open.map((s) => (
            <SettlementCard key={s.slug} s={s} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 lg:grid-cols-2">
        <div className="rounded-2xl border border-rule bg-card p-6">
          <h2 className="display text-2xl font-semibold">Find out in a minute</h2>
          <p className="mt-2 text-ink-soft">
            Answer a few yes/no questions. We’ll show official settlements that may match — then
            you file on the administrator’s site, not here.
          </p>
          <Link href="/quiz" className="btn btn-primary mt-5">
            Start the quiz
          </Link>
        </div>
        <AlertForm />
      </section>
    </div>
  );
}
