import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertForm } from "@/components/AlertForm";
import { DeadlineBadge } from "@/components/DeadlineBadge";
import {
  formatDeadline,
  getSettlement,
  settlements,
} from "@/lib/settlements";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return settlements.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const s = getSettlement(slug);
    if (!s) return {};
    const title = `${s.name} claim: deadline, payout, and how to file`;
    const description = `${s.shortName}: who qualifies, payout, proof needed, and the ${formatDeadline(s.deadline)} claim deadline. Official site: ${s.officialHost}.`;
    return {
      title,
      description,
      alternates: { canonical: `${SITE_URL}/settlements/${s.slug}` },
      openGraph: { title, description, url: `${SITE_URL}/settlements/${s.slug}` },
    };
  });
}

export default async function SettlementPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getSettlement(slug);
  if (!s) notFound();

  const pageUrl = `${SITE_URL}/settlements/${s.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        name: s.name,
        url: pageUrl,
        description: s.summary,
        dateModified: s.lastVerified,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
        about: {
          "@type": "Thing",
          name: s.caseName,
        },
        citation: s.sources.map((src) => src.url),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Settlements", item: `${SITE_URL}/settlements` },
          { "@type": "ListItem", position: 3, name: s.shortName, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `Who qualifies for the ${s.shortName} settlement?`,
            acceptedAnswer: { "@type": "Answer", text: s.whoQualifies },
          },
          {
            "@type": "Question",
            name: "What is the payout?",
            acceptedAnswer: { "@type": "Answer", text: s.payout },
          },
          {
            "@type": "Question",
            name: "What proof do I need?",
            acceptedAnswer: { "@type": "Answer", text: s.proofNeeded },
          },
          {
            "@type": "Question",
            name: "When is the claim deadline?",
            acceptedAnswer: { "@type": "Answer", text: s.deadlineNote },
          },
          ...s.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        ],
      },
      {
        "@type": "Event",
        name: `Claim deadline: ${s.name}`,
        startDate: s.deadline,
        endDate: s.deadline,
        eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: { "@type": "VirtualLocation", url: s.officialUrl },
        organizer: { "@type": "Organization", name: "Court-appointed claims administrator", url: s.officialUrl },
        description: s.deadlineNote,
      },
    ],
  };

  const rows = [
    ["Case", `${s.caseName}. ${s.court}`],
    ["Defendant", s.defendant],
    ["Who qualifies", s.whoQualifies],
    ["Payout", s.payout],
    ["Proof needed", s.proofNeeded],
    ["Deadline", s.deadlineNote],
    ["How to file", s.howToFile],
  ] as const;

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-sm text-ink-soft">
        <Link href="/settlements" className="hover:text-forest">
          Settlements
        </Link>{" "}
        / {s.category}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <DeadlineBadge iso={s.deadline} />
      </div>
      <h1 className="display mt-4 text-4xl font-semibold leading-tight">{s.name}</h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">{s.summary}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={s.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-official">
          File on the official site
        </a>
        <Link href="/quiz" className="btn btn-ghost">
          Check other matches
        </Link>
      </div>
      <p className="mt-3 text-xs text-ink-soft">
        Official administrator:{" "}
        <a href={s.officialUrl} className="underline" target="_blank" rel="noopener noreferrer">
          {s.officialHost}
        </a>
        . Last verified {s.lastVerified}. This page is not legal advice and is not affiliated with
        the parties or the administrator.
      </p>

      <dl className="mt-10 divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-card">
        {rows.map(([label, value]) => (
          <div key={label} className="grid gap-2 px-5 py-4 sm:grid-cols-[10rem_1fr]">
            <dt className="text-sm font-semibold uppercase tracking-wide text-gold">{label}</dt>
            <dd className="text-[15px] leading-relaxed text-ink">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-10">
        <h2 className="display text-2xl font-semibold">Sources</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
          {s.sources.map((src) => (
            <li key={src.url}>
              <a href={src.url} className="text-forest underline" target="_blank" rel="noopener noreferrer">
                {src.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {s.faqs.length > 0 ? (
        <section className="mt-10">
          <h2 className="display text-2xl font-semibold">Questions</h2>
          <div className="mt-4 space-y-4">
            {s.faqs.map((f) => (
              <div key={f.q} className="rounded-xl border border-rule bg-card p-4">
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <AlertForm className="mt-10" slug={s.slug} settlementName={s.shortName} />
    </article>
  );
}
