import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal disclaimer",
  description: `${SITE_NAME} is not a law firm, does not give legal advice, and is not affiliated with any court, defendant, class counsel, or claims administrator.`,
};

export default function LegalPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="display text-4xl font-semibold">Legal disclaimer</h1>
      <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink">
        <p>
          {SITE_NAME} is an independent information website. It is <strong>not a law firm</strong>,
          does not provide legal advice, and does not form an attorney-client relationship with you.
        </p>
        <p>
          {SITE_NAME} is <strong>not affiliated with</strong>, endorsed by, or operated by any court,
          defendant, plaintiff, class counsel, or court-appointed claims administrator. We do not
          file claims for users and we do not charge a fee to file. Official administrators never
          ask you to pay them a filing fee, share a bank login, or pay with a gift card.
        </p>
        <p>
          Settlement summaries are based on publicly available official notices and administrator
          websites. Deadlines, payouts, class definitions, and proof requirements can change. The
          official site named in your notice always controls. Confirm every fact there before you
          act, object, opt out, or do nothing.
        </p>
        <p>
          This directory is not complete. Absence from the list does not mean no settlement exists.
          Presence on the list does not mean you are a class member or will be paid.
        </p>
        <p>
          Defendants typically deny the allegations in these cases. Settlements are not admissions
          of wrongdoing unless the official documents say otherwise.
        </p>
      </div>
    </div>
  );
}
