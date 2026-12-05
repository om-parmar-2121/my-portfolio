import "server-only";
import type { ContactValues } from "@/features/contact/fields";

function deliveryConfig() {
  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM?.trim();
  const to = process.env.CONTACT_TO?.trim();
  return key && from && to ? { key, from, to } : null;
}

export function isContactConfigured() {
  return deliveryConfig() !== null;
}

export async function deliverContact(values: ContactValues, idempotencyKey: string | null) {
  const config = deliveryConfig();
  if (!config) return "unconfigured";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
      headers: {
        Authorization: "Bearer " + config.key,
        "Content-Type": "application/json",
        ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: values.email,
        subject: "Portfolio inquiry: " + values.subject,
        text: ["Name: " + values.name, "Email: " + values.email, "", values.message].join("\n"),
      }),
    });
    if (!response.ok) return "failed";
    const body = await response.json();
    return typeof body?.id === "string" && body.id.trim() ? "accepted" : "failed";
  } catch {
    return "failed";
  }
}
