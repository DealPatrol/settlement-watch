import type { Metadata } from "next";
import { QuizClient } from "./QuizClient";

export const metadata: Metadata = {
  title: "Eligibility quiz",
  description:
    "A 60-second yes/no quiz to see which open class-action settlements may apply to you. Not a legal determination — confirm on the official claim site.",
};

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="display text-4xl font-semibold">60-second eligibility quiz</h1>
      <p className="mt-3 text-ink-soft">
        Answer a few questions. We’ll point you to official settlements that might fit. We do not
        file claims, and a “yes” is not a guarantee you qualify.
      </p>
      <div className="mt-8">
        <QuizClient />
      </div>
    </div>
  );
}
