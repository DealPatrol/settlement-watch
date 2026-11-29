import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${SITE_NAME} collects, uses, and stores email addresses and related information.`,
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="display text-4xl font-semibold">Privacy policy</h1>
      <p className="mt-2 text-sm text-ink-soft">Last updated November 29, 2026.</p>
      <div className="mt-6 space-y-4 text-[15px] leading-relaxed">
        <p>
          {SITE_NAME} (“we”) operates this website to list open class-action settlements and to
          send optional deadline reminders.
        </p>
        <h2 className="display pt-2 text-2xl font-semibold">What we collect</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Email address</strong>, if you sign up for deadline alerts, and the settlement
            (if any) you asked to follow.
          </li>
          <li>
            <strong>Optional phone number</strong> in the future for Pro SMS reminders, only if you
            provide it.
          </li>
          <li>
            Basic server logs (IP address, browser, pages viewed) that our hosting provider may
            process to operate and secure the site.
          </li>
        </ul>
        <h2 className="display pt-2 text-2xl font-semibold">How we use it</h2>
        <p>
          We use your email to send settlement deadline reminders and, if you subscribe to Pro,
          related product messages about your membership. We do not sell your email list. We do
          not use alert signups to file a claim in your name.
        </p>
        <h2 className="display pt-2 text-2xl font-semibold">Payments</h2>
        <p>
          If you buy Pro, payment is processed by Stripe. We do not store your full card number.
          Stripe’s privacy policy applies to information you give Stripe at checkout.
        </p>
        <h2 className="display pt-2 text-2xl font-semibold">Retention and choices</h2>
        <p>
          You can unsubscribe from alerts using the link in any alert email. You can ask us to
          delete your alert record by emailing {CONTACT_EMAIL}. We keep records only as long as
          needed to provide the service or as required by law.
        </p>
        <h2 className="display pt-2 text-2xl font-semibold">Children</h2>
        <p>This site is not directed to children under 13, and we do not knowingly collect their information.</p>
        <h2 className="display pt-2 text-2xl font-semibold">Contact</h2>
        <p>
          Questions: {CONTACT_EMAIL}. If that inbox is not yet active, contact the operator through
          the business that published this site.
        </p>
      </div>
    </div>
  );
}
