import { SITE_NAME, SITE_URL } from "./site";

export async function sendEmail(to: string, subject: string, text: string, html: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.ALERT_FROM_EMAIL || "Settlement Watch <alerts@settlementwatch.org>";
  if (!key) return { sent: false as const, reason: "no_provider" as const };
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to, subject, text, html }),
  });
  if (!res.ok) {
    const body = await res.text();
    console.error("Resend error", res.status, body);
    return { sent: false as const, reason: "provider_error" as const };
  }
  return { sent: true as const };
}

export function welcomeEmail(opts: {
  settlementName?: string;
  unsubscribeUrl: string;
}) {
  const subject = opts.settlementName
    ? `Deadline alerts on for ${opts.settlementName}`
    : `${SITE_NAME}: deadline alerts are on`;
  const text = [
    `You're signed up for free ${SITE_NAME} deadline reminders${
      opts.settlementName ? ` for ${opts.settlementName}` : " for open settlements we list"
    }.`,
    "",
    "This is not legal advice and we are not affiliated with any court, defendant, or claims administrator. Always file on the official claim site. Filing a claim is free.",
    "",
    `Browse settlements: ${SITE_URL}`,
    `Unsubscribe: ${opts.unsubscribeUrl}`,
  ].join("\n");
  const html = `<p>You're signed up for free ${SITE_NAME} deadline reminders${
    opts.settlementName ? ` for <strong>${opts.settlementName}</strong>` : " for open settlements we list"
  }.</p>
  <p>This is not legal advice and we are not affiliated with any court, defendant, or claims administrator. Always file on the official claim site. Filing a claim is free.</p>
  <p><a href="${SITE_URL}">Browse settlements</a> · <a href="${opts.unsubscribeUrl}">Unsubscribe</a></p>`;
  return { subject, text, html };
}

export function reminderEmail(opts: {
  settlementName: string;
  deadline: string;
  officialUrl: string;
  pageUrl: string;
  kind: "week" | "day";
  unsubscribeUrl: string;
}) {
  const when = opts.kind === "day" ? "tomorrow (or today, depending on the official cutoff time)" : "in about a week";
  const subject = `${opts.settlementName}: claim deadline ${when}`;
  const text = [
    `A reminder from ${SITE_NAME}: the claim deadline for ${opts.settlementName} is ${opts.deadline}.`,
    "",
    `File only on the official site: ${opts.officialUrl}`,
    `Our summary page: ${opts.pageUrl}`,
    "",
    "This is not legal advice. We are not the claims administrator and are not affiliated with the parties. Filing is free. Deadlines can change — confirm on the official site.",
    "",
    `Unsubscribe: ${opts.unsubscribeUrl}`,
  ].join("\n");
  const html = `<p>A reminder from ${SITE_NAME}: the claim deadline for <strong>${opts.settlementName}</strong> is <strong>${opts.deadline}</strong>.</p>
  <p>File only on the official site: <a href="${opts.officialUrl}">${opts.officialUrl}</a></p>
  <p>Our summary: <a href="${opts.pageUrl}">${opts.pageUrl}</a></p>
  <p>This is not legal advice. We are not the claims administrator and are not affiliated with the parties. Filing is free. Deadlines can change — confirm on the official site.</p>
  <p><a href="${opts.unsubscribeUrl}">Unsubscribe</a></p>`;
  return { subject, text, html };
}
