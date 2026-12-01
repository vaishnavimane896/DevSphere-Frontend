import { useEffect, useState } from "react";
import { api } from "./api";
import { isSignedIn } from "./auth";

// One request shared by every consumer (header chip, etc.). Data comes from GET /me/dashboard.
let cache = null;
let inflight = null;

/** Signed-in user's headline numbers ({ solved, rank, streak … }) or null when signed out / unavailable. */
export function useMyStats() {
  const [stats, setStats] = useState(cache);
  useEffect(() => {
    if (cache || !isSignedIn()) return;
    inflight ||= api.get("/me/dashboard").then((d) => (cache = d?.stats || null)).catch(() => null).finally(() => { inflight = null; });
    let alive = true;
    inflight.then((s) => alive && setStats(s));
    return () => { alive = false; };
  }, []);
  return stats;
}
