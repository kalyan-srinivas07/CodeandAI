import { SITE_PHONE, WEB3FORMS_ACCESS_KEY } from "@/lib/site";

export type InquiryFields = Record<string, string>;

type SubmitResult = { ok: true } | { ok: false; error: string };

const EMAIL_TIMEOUT_MS = 8000;

function buildBodyLines(fields: InquiryFields): string {
  return Object.entries(fields)
    .filter(([key]) => !key.startsWith("_"))
    .map(([key, value]) => `${key}: ${value || "—"}`)
    .join("\n");
}

function openWhatsAppInquiry(subject: string, fields: InquiryFields) {
  const phone = SITE_PHONE.replace(/\D/g, "");
  const text = [`*${subject}*`, "", buildBodyLines(fields)].join("\n");
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

async function fetchWithTimeout(
  input: RequestInfo | URL,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

async function submitWeb3Forms(
  subject: string,
  fields: InquiryFields,
  accessKey: string
): Promise<boolean> {
  const response = await fetchWithTimeout(
    "https://api.web3forms.com/submit",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject,
        from_name: "CodeAI Cloud Website",
        ...fields,
        botcheck: false,
      }),
    },
    EMAIL_TIMEOUT_MS
  );

  const result = (await response.json().catch(() => ({}))) as {
    success?: boolean;
  };

  return response.ok && result.success === true;
}

/** Email Get Free Consultation / contact inquiries via Web3Forms. */
export async function submitInquiry(
  subject: string,
  fields: InquiryFields
): Promise<SubmitResult> {
  const accessKey =
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() || WEB3FORMS_ACCESS_KEY;

  try {
    const sent = await submitWeb3Forms(subject, fields, accessKey);
    if (sent) return { ok: true };
    return {
      ok: false,
      error: "Could not send email right now. Please try again in a moment.",
    };
  } catch {
    openWhatsAppInquiry(subject, fields);
    return {
      ok: false,
      error:
        "Email timed out. A WhatsApp draft was opened as backup — tap Send there, or retry the form.",
    };
  }
}
