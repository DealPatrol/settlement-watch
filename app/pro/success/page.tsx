import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "You're in Pro", robots: { index: false, follow: false } };

export default function ProSuccessPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="display text-4xl font-semibold">Welcome to Pro</h1>
      <p className="mt-4 text-ink-soft">
        Thanks for subscribing. Keep using the quiz and directory, and turn on email alerts for any
        settlement you want to watch. A claims tracker you can mark in your browser is next — we’ll
        email Pro members as it lands.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/quiz" className="btn btn-primary">
          Take the quiz
        </Link>
        <Link href="/settlements" className="btn btn-ghost">
          Browse settlements
        </Link>
      </div>
    </div>
  );
}
