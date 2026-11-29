import type { Metadata } from "next";
import { AlertForm } from "@/components/AlertForm";
import { openSettlements } from "@/lib/settlements";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Free deadline alerts",
  description:
    "Get a free email reminder before class-action claim deadlines. Unsubscribe anytime. Not legal advice.",
};

export default function AlertsPage() {
  const open = openSettlements();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="display text-4xl font-semibold">Free deadline alerts</h1>
      <p className="mt-3 text-ink-soft">
        We’ll email you before a claim window closes on settlements you care about. This is a
        reminder service only. We will not file a claim for you, and we are not a law firm.
      </p>
      <AlertForm className="mt-8" />
      <h2 className="display mt-10 text-2xl font-semibold">Or follow one settlement</h2>
      <ul className="mt-4 space-y-2 text-sm">
        {open.map((s) => (
          <li key={s.slug}>
            <Link href={`/settlements/${s.slug}`} className="text-forest hover:underline">
              {s.shortName}
            </Link>{" "}
            <span className="text-ink-soft">— deadline {s.deadline}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
