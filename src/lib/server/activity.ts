import { NextResponse } from "next/server";

export function activityRoute<T extends object>(
  parameter: string,
  account: string,
  fetchActivity: () => Promise<{ data: T; source: "platform" | "proxy"; empty: boolean }>,
) {
  type Snapshot = Awaited<ReturnType<typeof fetchActivity>> & { fetchedAt: string; time: number };
  let snapshot: Snapshot | undefined;
  let pending: Promise<Snapshot> | undefined;
  let retryAfter = 0;
  const headers = { "Cache-Control": "no-store" };

  function success(value: Snapshot, freshness: "live" | "cached", stale = false) {
    return NextResponse.json({
      success: true,
      ...value.data,
      empty: value.empty,
      source: value.source,
      freshness,
      stale,
      fetchedAt: value.fetchedAt,
    }, { headers });
  }

  return async function GET(request: Request) {
    const requested = new URL(request.url).searchParams.get(parameter);
    if (requested && requested.toLowerCase() !== account.toLowerCase()) {
      return NextResponse.json({ success: false, status: "unavailable" }, { status: 400, headers });
    }

    if (snapshot && Date.now() - snapshot.time < 15 * 60_000) return success(snapshot, "cached");

    if (Date.now() >= retryAfter) {
      if (!pending) {
        pending = fetchActivity().then((result) => {
          const time = Date.now();
          snapshot = { ...result, fetchedAt: new Date(time).toISOString(), time };
          return snapshot;
        }).catch((error: unknown) => {
          retryAfter = Date.now() + 60_000;
          throw error;
        }).finally(() => { pending = undefined; });
      }
      try {
        return success(await pending, "live");
      } catch {
        // Only reuse a real previously fetched result.
      }
    }

    if (snapshot && Date.now() - snapshot.time < 24 * 60 * 60_000) return success(snapshot, "cached", true);
    return NextResponse.json({ success: false, status: "unavailable" }, { status: 503, headers });
  };
}

export async function fetchActivityJSON(url: string, options?: RequestInit): Promise<unknown> {
  const response = await fetch(url, {
    ...options,
    cache: "no-store",
    signal: AbortSignal.timeout(3200),
  });
  if (!response.ok) throw new Error("Activity provider declined the request.");
  return response.json();
}

export function record(value: unknown) {
  return value !== null && typeof value === "object" ? value as Record<string, unknown> : undefined;
}

export function count(value: unknown): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) throw new Error("Invalid activity count.");
  return value;
}
