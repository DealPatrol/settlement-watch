import { NextResponse } from "next/server";
import { removeByToken } from "@/lib/db";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("token") || "";
  let removed = 0;
  try {
    if (token) removed = await removeByToken(token);
  } catch (err) {
    console.error(err);
  }
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Unsubscribed · ${SITE_NAME}</title>
  <meta name="robots" content="noindex"><meta name="viewport" content="width=device-width, initial-scale=1">
  <style>body{font-family:system-ui,sans-serif;background:#f4efe4;color:#14231c;padding:3rem 1.25rem;max-width:36rem;margin:0 auto;line-height:1.5}</style>
  </head><body>
  <h1>${removed ? "You're unsubscribed." : "We couldn't find that subscription."}</h1>
  <p>${removed ? "You will no longer get deadline reminder emails from this signup." : "The link may have already been used, or the list is still being connected."}</p>
  <p><a href="${SITE_URL}">Return to ${SITE_NAME}</a></p>
  </body></html>`;
  return new NextResponse(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
