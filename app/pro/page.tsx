import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pro — $3.99/mo",
  description:
    "Settlement Watch Pro is $3.99 a month for a personal claims tracker, new-match alerts, and SMS deadline reminders when SMS is enabled.",
};

const features = [
  "A personal “my claims” tracker so you can mark settlements you’ve reviewed or filed",
  "New-match email alerts when we add a settlement that fits a quiz profile you saved",
  "SMS deadline reminders (when a messaging number is connected on this account)",
  "The same free directory, quiz, and official-site links everyone gets",
];

export default function ProPage() {
  const link = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Membership</p>
      <h1 className="display mt-2 text-4xl font-semibold">Pro is $3.99 a month</h1>
      <p className="mt-3 text-lg text-ink-soft">
        The directory, quiz, and email deadline alerts stay free. Pro is for people who want a
        tracker and tighter reminders.
      </p>
      <ul className="mt-8 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex gap-3 rounded-xl border border-rule bg-card px-4 py-3 text-sm leading-relaxed">
            <span aria-hidden className="mt-0.5 font-bold text-forest">
              ✓
            </span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8 rounded-2xl border border-rule bg-paper-2 p-6">
        {link ? (
          <a href={link} className="btn btn-gold text-base">
            Subscribe to Pro — $3.99/mo
          </a>
        ) : (
          <p className="text-sm text-ink-soft">
            The checkout link is being connected. Email alerts on the{" "}
            <Link href="/alerts" className="underline">
              alerts page
            </Link>{" "}
            are already free.
          </p>
        )}
        <p className="mt-4 text-xs text-ink-soft">
          Billed monthly through Stripe. Cancel anytime from the payment receipt Stripe emails you.
          Pro does not file claims, give legal advice, or guarantee eligibility or payment.
        </p>
      </div>
    </div>
  );
}
