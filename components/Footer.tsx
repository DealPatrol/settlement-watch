import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-rule bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="max-w-3xl text-sm leading-relaxed text-paper/85">
          {SITE_NAME} is an independent directory. It is <strong>not legal advice</strong> and is{" "}
          <strong>not affiliated</strong> with any court, defendant, class counsel, or claims
          administrator. We link only to official claim sites. Filing a claim is free — never pay a
          third party a fee to file, and never give anyone your bank login or a gift card. Deadlines
          and terms can change; the official site named in your notice always controls.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/settlements" className="underline-offset-2 hover:underline">
            Settlements
          </Link>
          <Link href="/quiz" className="underline-offset-2 hover:underline">
            Eligibility quiz
          </Link>
          <Link href="/alerts" className="underline-offset-2 hover:underline">
            Alerts
          </Link>
          <Link href="/pro" className="underline-offset-2 hover:underline">
            Pro
          </Link>
          <Link href="/legal" className="underline-offset-2 hover:underline">
            Legal disclaimer
          </Link>
          <Link href="/privacy" className="underline-offset-2 hover:underline">
            Privacy
          </Link>
        </div>
        <p className="mt-6 text-xs text-paper/60">
          © {new Date().getFullYear()} {SITE_NAME}. All summaries are based on public official
          notices and should be confirmed on the administrator’s site before you file.
        </p>
      </div>
    </footer>
  );
}
