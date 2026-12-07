"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./contact.module.css";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const pending = useRef(false);

  async function copy() {
    if (pending.current) return;
    pending.current = true;
    setState("idle");
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    } finally {
      pending.current = false;
    }
  }

  return (
    <>
      <button className="ui-button ui-button-secondary" type="button" onClick={copy}>
        {state === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        Copy email
      </button>
      <p className={styles.copyStatus} role="status" aria-atomic="true">
        {state === "copied" && "Email copied."}
        {state === "failed" && "Clipboard unavailable. Select the email address to copy it manually."}
      </p>
    </>
  );
}
