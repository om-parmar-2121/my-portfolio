"use client";

import { useRef, useState, type FormEvent } from "react";
import { SlideLoader } from "@/components/ui/SlideLoader";
import { contactFields, contactKeys, validateContact, type ContactErrors, type ContactValues } from "./fields";
import styles from "./contact.module.css";

const initial: ContactValues = { name: "", email: "", subject: "", message: "" };

export function ContactForm({ configured }: { configured: boolean }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [notice, setNotice] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "accepted" | "error">("idle");
  const pending = useRef(false);
  const attempt = useRef<{ body: string; key: string } | null>(null);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || !configured) return;
    const form = validateContact(values);
    setErrors(form.errors);
    if (!form.valid) {
      setStatus("error");
      setNotice("Check the highlighted fields.");
      document.getElementById("contact-" + contactKeys.find((key) => form.errors[key]))?.focus();
      return;
    }

    const body = JSON.stringify(form.values);
    pending.current = true;
    setStatus("sending");
    setNotice("Submitting your message…");
    try {
      if (attempt.current?.body !== body) {
        const key = Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
        attempt.current = { body, key };
      }
      const response = await fetch("/api/contact", {
        method: "POST",
        signal: AbortSignal.timeout(15_000),
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.key },
        body,
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true) {
        setErrors(result?.fields ?? {});
        setStatus("error");
        setNotice(typeof result?.error === "string" ? result.error : "The message was not accepted. Please retry or email directly.");
        return;
      }
      setStatus("accepted");
      setNotice("Your message was accepted for delivery.");
      setValues(initial);
      attempt.current = null;
    } catch {
      setStatus("error");
      setNotice("We couldn't confirm acceptance. Your message is still here. Retry or email directly.");
    } finally {
      pending.current = false;
    }
  }

  return (
    <form className={styles.form} onSubmit={send} noValidate>
      <h3>Send a message</h3>
      {!configured && <p className={styles.formNote}>The form is unavailable. You can still email me directly.</p>}
      <fieldset disabled={status === "sending" || !configured}>
        {contactKeys.map((key) => {
          const field = contactFields[key];
          const id = "contact-" + key;
          const shared = {
            id, name: key, required: true, maxLength: field.maxLength, value: values[key],
            className: "ui-field",
            "aria-invalid": !!errors[key],
            "aria-describedby": errors[key] ? id + "-error" : undefined,
          };

          return (
            <div key={key}>
              <label htmlFor={id}>{field.label}</label>
              {key === "message" ? <textarea {...shared} rows={5} onChange={(event) => setValues({ ...values, [key]: event.target.value })} /> :
                <input {...shared} type={key === "email" ? "email" : "text"} autoComplete={key === "subject" ? "off" : key} onChange={(event) => setValues({ ...values, [key]: event.target.value })} />}
              {errors[key] && <p id={id + "-error"} className={styles.formError}>{errors[key]}</p>}
            </div>
          );
        })}
        <button className="ui-button ui-button-primary" type="submit">
          {status === "sending" && <SlideLoader label="" size={20} />}
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </fieldset>
      <p role="status" aria-atomic="true" className={status === "error" ? styles.formError : styles.formNote}>{notice}</p>
    </form>
  );
}
