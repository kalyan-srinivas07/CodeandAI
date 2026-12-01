import { SITE_EMAIL, SITE_PHONE } from "@/lib/site";

export type InquiryFields = Record<string, string>;

type SubmitResult = { ok: true } | { ok: false; error: string };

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

async function submitWeb3Forms(
  subject: string,
  fields: InquiryFields,
  accessKey: string
): Promise<boolean> {
  const response = await fetch("https://api.web3forms.com/submit", {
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
  });

  const result = (await response.json().catch(() => ({}))) as {
    success?: boolean;
  };

  return response.ok && result.success === true;
}

async function submitFormSubmit(
  subject: string,
  fields: InquiryFields
): Promise<"ok" | "activation" | "error"> {
  const response = await fetch(`https://formsubmit.co/ajax/${SITE_EMAIL}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      ...fields,
      _subject: subject,
      _template: "table",
      _captcha: "false",
    }),
  });

  const result = (await response.json().catch(() => ({}))) as {
    success?: string | boolean;
    message?: string;
  };

  const needsActivation =
    typeof result.message === "string" &&
    result.message.toLowerCase().includes("activation");

  if (needsActivation) return "activation";

  const ok = result.success === true || result.success === "true";
  return response.ok && ok ? "ok" : "error";
}

/**
 * Deliver a site inquiry without blocking on FormSubmit's one-time Gmail activation.
 * Prefers Web3Forms when configured; otherwise FormSubmit; WhatsApp is the reliable fallback.
 */
export async function submitInquiry(
  subject: string,
  fields: InquiryFields
): Promise<SubmitResult> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

  try {
    if (accessKey) {
      const sent = await submitWeb3Forms(subject, fields, accessKey);
      if (sent) return { ok: true };
    } else {
      const status = await submitFormSubmit(subject, fields);
      if (status === "ok") return { ok: true };
    }
  } catch {
    // Fall through to WhatsApp so the lead is never lost.
  }

  openWhatsAppInquiry(subject, fields);
  return { ok: true };
}
