import { NextResponse } from "next/server";
import { validateContact } from "@/features/contact/fields";
import { deliverContact } from "@/lib/server/contact-delivery";

const maxBytes = 32_768;

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  let bytes = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) throw new RangeError();
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch (error) {
    void reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return NextResponse.json({ success: false, error: "Send the form as JSON." }, { status: 415 });
  }

  const key = request.headers.get("idempotency-key");
  if (key && !/^[a-zA-Z0-9-]{1,80}$/.test(key)) {
    return NextResponse.json({ success: false, error: "Invalid submission reference." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await readBody(request);
  } catch (error) {
    const oversized = error instanceof RangeError;
    return NextResponse.json({ success: false, error: oversized ? "The message is too large." : "The form could not be read." }, { status: oversized ? 413 : 400 });
  }

  const form = validateContact(body);
  if (!form.valid) {
    return NextResponse.json({ success: false, error: "Check the highlighted fields.", fields: form.errors }, { status: 400 });
  }

  const result = await deliverContact(form.values, key);
  if (result === "accepted") return NextResponse.json({ success: true });
  if (result === "unconfigured") {
    return NextResponse.json({ success: false, error: "The contact form is unavailable. Please email directly." }, { status: 503 });
  }

  return NextResponse.json({ success: false, error: "We couldn't confirm acceptance. Your message is still here. Retry or email directly." }, { status: 502 });
}
