import { useEffect, useState } from "react";
import { api } from "../../../lib/api";

/** Fetches landing-page data once. `data` stays null on failure so a section can quietly hide itself. */
export function useLanding(path, pick) {
  const [data, setData] = useState(null);
  useEffect(() => {
    let cancelled = false;
    api.get(path).then((result) => !cancelled && setData(pick(result))).catch(() => {});
    return () => { cancelled = true; };
  }, [path]); // eslint-disable-line react-hooks/exhaustive-deps
  return data;
}
