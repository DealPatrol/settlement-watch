import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

const links = [
  { href: "/settlements", label: "Settlements" },
  { href: "/quiz", label: "Eligibility quiz" },
  { href: "/alerts", label: "Deadline alerts" },
  { href: "/pro", label: "Pro" },
];

export function Header() {
  return (
    <header className="border-b border-rule bg-card/80 backdrop-blur sticky top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-forest text-sm font-bold text-paper">
            S
          </span>
          <span className="display text-lg font-semibold tracking-tight text-ink">
            {SITE_NAME}
          </span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-ink-soft sm:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-forest">
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/quiz" className="btn btn-primary text-sm px-3 py-2 sm:hidden">
          Quiz
        </Link>
      </div>
      <div className="flex gap-4 overflow-x-auto border-t border-rule px-4 py-2 text-sm text-ink-soft sm:hidden">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="whitespace-nowrap">
            {l.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
