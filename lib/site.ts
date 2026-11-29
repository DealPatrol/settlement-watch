export const SITE_NAME = "Settlement Watch";
export const SITE_TAGLINE =
  "Open class-action settlements you may qualify for — with links only to official claim sites.";
export const SITE_DESCRIPTION =
  "A free directory of open U.S. class-action settlements. See who qualifies, the payout, proof needed, and the claim deadline, then go to the official administrator site to file. Not legal advice. Not affiliated with any court, defendant, or claims administrator.";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://settlement-watch.vercel.app"
).replace(/\/$/, "");
export const CONTACT_EMAIL = "hello@settlementwatch.org";
export const LAST_REVIEWED = "November 29, 2026";
