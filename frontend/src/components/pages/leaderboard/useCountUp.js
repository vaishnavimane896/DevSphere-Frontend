import { useEffect, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

/** Counts from 0 to `value` once, so numbers feel alive when a page opens. */
export function useCountUp(value, duration = 0.8) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? value : 0);
  useEffect(() => {
    if (reduce) return undefined;
    const controls = animate(0, Number(value) || 0, { duration, ease: "easeOut", onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [value, duration, reduce]);
  return reduce ? value : shown;
}
