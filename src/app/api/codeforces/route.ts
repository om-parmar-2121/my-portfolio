import { STATS_CONFIG } from "@/data/stats";
import { activityRoute, count, fetchActivityJSON, record } from "@/lib/server/activity";

export const dynamic = "force-dynamic";
const { handle } = STATS_CONFIG.codeforces;

export const GET = activityRoute("handle", handle, async () => {
  const payload = record(await fetchActivityJSON("https://codeforces.com/api/user.info?handles=" + encodeURIComponent(handle)));
  if (payload?.status !== "OK" || !Array.isArray(payload.result)) throw new Error("Missing Codeforces profile.");
  const user = record(payload.result[0]);
  if (typeof user?.handle !== "string" || user.handle.toLowerCase() !== handle.toLowerCase()) throw new Error("Unexpected Codeforces profile.");
  const currentRating = user.rating == null ? null : count(user.rating);
  const maxRating = user.maxRating == null ? null : count(user.maxRating);
  const rank = typeof user.rank === "string" && user.rank.trim() ? user.rank : null;
  return { data: { handle: user.handle, currentRating, maxRating, rank }, source: "platform", empty: currentRating === null && maxRating === null };
});
