import { NextResponse } from "next/server";
import { alreadySent, listAlertSubscribers, markSent } from "@/lib/db";
import { reminderEmail, sendEmail } from "@/lib/email";
import { daysUntil, formatDeadline, settlements } from "@/lib/settlements";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

function authorized(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const header = req.headers.get("authorization") || "";
  const bearer = header.startsWith("Bearer ") ? header.slice(7) : "";
  const query = new URL(req.url).searchParams.get("secret") || "";
  return bearer === secret || query === secret;
}

export async function GET(req: Request) {
  if (!authorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const subs = await listAlertSubscribers();
  let attempted = 0;
  let sent = 0;
  for (const sub of subs) {
    const targets = sub.settlement_slug
      ? settlements.filter((s) => s.slug === sub.settlement_slug)
      : settlements;
    for (const s of targets) {
      const days = daysUntil(s.deadline);
      const kind = days === 1 || days === 0 ? "day" : days === 7 ? "week" : null;
      if (!kind) continue;
      if (await alreadySent(sub.email, s.slug, kind)) continue;
      attempted += 1;
      const mail = reminderEmail({
        settlementName: s.name,
        deadline: formatDeadline(s.deadline),
        officialUrl: s.officialUrl,
        pageUrl: `${SITE_URL}/settlements/${s.slug}`,
        kind,
        unsubscribeUrl: `${SITE_URL}/api/alerts/unsubscribe?token=${sub.unsubscribe_token}`,
      });
      const result = await sendEmail(sub.email, mail.subject, mail.text, mail.html);
      if (result.sent) {
        await markSent(sub.email, s.slug, kind);
        sent += 1;
      }
    }
  }
  return NextResponse.json({ ok: true, subscribers: subs.length, attempted, sent });
}
