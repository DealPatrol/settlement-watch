"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AlertForm } from "@/components/AlertForm";
import { DeadlineBadge } from "@/components/DeadlineBadge";
import { matchesForAnswers, quizQuestions } from "@/lib/settlements";

export function QuizClient() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const done = step >= quizQuestions.length;
  const matches = useMemo(() => (done ? matchesForAnswers(answers) : []), [done, answers]);

  function choose(value: boolean) {
    const q = quizQuestions[step];
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    setStep(step + 1);
  }

  if (!done) {
    const q = quizQuestions[step];
    const progress = `${step + 1} of ${quizQuestions.length}`;
    return (
      <div className="rounded-2xl border border-rule bg-card p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-gold">{progress}</p>
        <h2 className="display mt-3 text-2xl font-semibold leading-snug sm:text-3xl">{q.prompt}</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary min-w-28" onClick={() => choose(true)}>
            Yes
          </button>
          <button type="button" className="btn btn-ghost min-w-28" onClick={() => choose(false)}>
            No / not sure
          </button>
        </div>
        <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-paper-2">
          <div
            className="h-full bg-forest transition-all"
            style={{ width: `${(step / quizQuestions.length) * 100}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="display text-3xl font-semibold">
        {matches.length ? `${matches.length} possible match${matches.length === 1 ? "" : "es"}` : "No clear matches in our current list"}
      </h2>
      <p className="mt-2 text-ink-soft">
        This quiz is a starting point, not a legal determination. Only the official class definition
        and the claims administrator can decide if you are eligible.
      </p>
      {matches.length ? (
        <ul className="mt-6 space-y-4">
          {matches.map((s) => (
            <li key={s.slug} className="rounded-2xl border border-rule bg-card p-5">
              <DeadlineBadge iso={s.deadline} compact />
              <h3 className="display mt-2 text-xl font-semibold">
                <Link href={`/settlements/${s.slug}`} className="hover:text-forest">
                  {s.name}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-ink-soft">{s.whoQualifies}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={`/settlements/${s.slug}`} className="btn btn-ghost text-sm py-2">
                  Read the summary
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
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-ink-soft">
          You can still{" "}
          <Link href="/settlements" className="underline">
            browse every open settlement
          </Link>{" "}
          we list, or check back as new official notices are added.
        </p>
      )}
      <button
        type="button"
        className="btn btn-ghost mt-6"
        onClick={() => {
          setStep(0);
          setAnswers({});
        }}
      >
        Retake the quiz
      </button>
      <AlertForm className="mt-8" />
    </div>
  );
}
