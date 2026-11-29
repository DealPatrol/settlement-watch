import { neon, NeonQueryFunction } from "@neondatabase/serverless";
import { randomBytes } from "crypto";

let sql: NeonQueryFunction<false, false> | null = null;
let ready: Promise<void> | null = null;

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!sql) sql = neon(url);
  return sql;
}

async function ensureSchema() {
  const db = getSql();
  if (!db) return;
  if (!ready) {
    ready = (async () => {
      await db`
        CREATE TABLE IF NOT EXISTS alert_subscribers (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          email TEXT NOT NULL,
          settlement_slug TEXT,
          unsubscribe_token TEXT NOT NULL UNIQUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )
      `;
      await db`
        CREATE UNIQUE INDEX IF NOT EXISTS alert_subscribers_email_slug
        ON alert_subscribers (lower(email), COALESCE(settlement_slug, ''))
      `;
      await db`
        CREATE TABLE IF NOT EXISTS reminder_log (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          email TEXT NOT NULL,
          settlement_slug TEXT NOT NULL,
          kind TEXT NOT NULL,
          sent_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )
      `;
    })().catch((err) => {
      ready = null;
      throw err;
    });
  }
  await ready;
}

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

export async function addAlertSubscriber(email: string, settlementSlug: string | null) {
  const db = getSql();
  if (!db) {
    throw new Error("NO_DATABASE");
  }
  await ensureSchema();
  const token = randomBytes(24).toString("hex");
  const normalized = email.trim().toLowerCase();
  const rows = await db`
    INSERT INTO alert_subscribers (email, settlement_slug, unsubscribe_token)
    VALUES (${normalized}, ${settlementSlug}, ${token})
    ON CONFLICT (lower(email), COALESCE(settlement_slug, ''))
    DO UPDATE SET email = EXCLUDED.email
    RETURNING email, settlement_slug, unsubscribe_token
  `;
  return rows[0] as {
    email: string;
    settlement_slug: string | null;
    unsubscribe_token: string;
  };
}

export async function removeByToken(token: string) {
  const db = getSql();
  if (!db) return 0;
  await ensureSchema();
  const rows = await db`
    DELETE FROM alert_subscribers
    WHERE unsubscribe_token = ${token}
    RETURNING id
  `;
  return rows.length;
}

export async function listAlertSubscribers() {
  const db = getSql();
  if (!db) return [];
  await ensureSchema();
  return (await db`
    SELECT email, settlement_slug, unsubscribe_token
    FROM alert_subscribers
  `) as {
    email: string;
    settlement_slug: string | null;
    unsubscribe_token: string;
  }[];
}

export async function alreadySent(email: string, slug: string, kind: string) {
  const db = getSql();
  if (!db) return false;
  const rows = await db`
    SELECT 1 FROM reminder_log
    WHERE email = ${email} AND settlement_slug = ${slug} AND kind = ${kind}
    LIMIT 1
  `;
  return rows.length > 0;
}

export async function markSent(email: string, slug: string, kind: string) {
  const db = getSql();
  if (!db) return;
  await db`
    INSERT INTO reminder_log (email, settlement_slug, kind)
    VALUES (${email}, ${slug}, ${kind})
  `;
}
