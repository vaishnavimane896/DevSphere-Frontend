import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "./api";

/**
 * GET helper for list pages: { data, status: "loading" | "ready" | "error", reload }.
 * `select` maps the raw response; keep it stable (module-level fn) or wrap in useCallback.
 * Pass `path = null` to skip the request.
 */
export function useApi(path, select) {
  const [state, setState] = useState({ data: null, status: path ? "loading" : "idle" });
  const [tick, setTick] = useState(0);
  const selectRef = useRef(select);
  useEffect(() => { selectRef.current = select; });

  useEffect(() => {
    if (!path) return;
    let cancelled = false;
    api.get(path)
      .then((raw) => !cancelled && setState({ data: selectRef.current ? selectRef.current(raw) : raw, status: "ready" }))
      .catch(() => !cancelled && setState((s) => ({ ...s, status: "error" })));
    return () => { cancelled = true; };
  }, [path, tick]);

  const reload = useCallback(() => { setState((s) => ({ ...s, status: "loading" })); setTick((t) => t + 1); }, []);
  return { ...state, reload };
}
