import { NextResponse } from "next/server";
import { addAlertSubscriber, hasDatabase } from "@/lib/db";
import { welcomeEmail, sendEmail } from "@/lib/email";
import { getSettlement } from "@/lib/settlements";
import { SITE_URL } from "@/lib/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: { email?: string; slug?: string | null };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const email = (body.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  const slug = body.slug || null;
  const settlement = slug ? getSettlement(slug) : undefined;
  if (slug && !settlement) {
    return NextResponse.json({ error: "That settlement was not found." }, { status: 400 });
  }
  if (!hasDatabase()) {
    return NextResponse.json(
      {
        error:
          "Alert storage is still being connected. Please try again shortly, or check back after the database is attached.",
      },
      { status: 503 },
    );
  }
  try {
    const row = await addAlertSubscriber(email, slug);
    const unsubscribeUrl = `${SITE_URL}/api/alerts/unsubscribe?token=${row.unsubscribe_token}`;
    const mail = welcomeEmail({
      settlementName: settlement?.name,
      unsubscribeUrl,
    });
    const sent = await sendEmail(email, mail.subject, mail.text, mail.html);
    const message = sent.sent
      ? "You're on the list. Check your inbox for a confirmation."
      : "You're on the list. We'll email deadline reminders once outbound email is fully connected; your address is saved either way.";
    return NextResponse.json({ ok: true, message });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not save that signup. Try again." }, { status: 500 });
  }
}
