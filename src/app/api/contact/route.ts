import { NextResponse } from "next/server";

/**
 * Contact forms submit from the browser via src/lib/submitInquiry.ts
 * (Web3Forms with short timeout, else WhatsApp). Free email providers
 * block server IPs, so this route is intentionally unavailable.
 */
export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      error: "Use the on-page form. Browser submit is required for free email delivery.",
    },
    { status: 405 }
  );
}
