"use client";

import { useEffect, useState } from "react";

export type ActivityDetails = {
  empty: boolean;
  source: "platform" | "proxy";
  freshness: "live" | "cached";
  stale: boolean;
  fetchedAt: string;
};

type Result<T> = { status: "loading" } | { status: "ready"; data: T; details: ActivityDetails } | { status: "unavailable" };

function hasActivityDetails(value: unknown): value is ActivityDetails {
  if (!value || typeof value !== "object") return false;
  const details = value as Record<string, unknown>;
  return typeof details.empty === "boolean" && typeof details.stale === "boolean" &&
    (details.source === "platform" || details.source === "proxy") &&
    (details.freshness === "live" || details.freshness === "cached") &&
    typeof details.fetchedAt === "string" && Number.isFinite(Date.parse(details.fetchedAt));
}

export function useActivityData<T>(path: string, isValid: (value: unknown) => value is T, timeoutMs = 9_000) {
  const [result, setResult] = useState<Result<T>>({ status: "loading" });

  useEffect(() => {
    const request = new AbortController();
    let active = true;
    const timeout = window.setTimeout(() => request.abort(), timeoutMs);
    async function fetchActivity() {
      try {
        const response = await fetch(path, { signal: request.signal });
        const data: unknown = response.ok ? await response.json() : null;
        if (active) setResult(isValid(data) && hasActivityDetails(data)
          ? { status: "ready", data, details: data }
          : { status: "unavailable" });
      } catch {
        if (active) setResult({ status: "unavailable" });
      } finally {
        window.clearTimeout(timeout);
      }
    }
    void fetchActivity();
    return () => {
      active = false;
      window.clearTimeout(timeout);
      request.abort();
    };
  }, [path, isValid, timeoutMs]);

  return result;
}

export function hasNumericFields(value: unknown, keys: string[]): value is Record<string, unknown> {
  if (!value || typeof value !== "object") return false;
  const fields = value as Record<string, unknown>;
  return keys.every((key) => Number.isSafeInteger(fields[key]) && Number(fields[key]) >= 0);
}
