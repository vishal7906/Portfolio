import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * A counter that ticks every `ms` while its element is on screen. Loops on
 * the page (captions, a toggle, a sync badge) use it, so nothing runs while
 * scrolled away, and nothing loops at all with Reduce Motion on.
 */
export function useTicker<T extends Element>(ms: number) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setTick((t) => t + 1), ms);
    return () => clearInterval(id);
  }, [inView, reduce, ms]);

  return { ref, tick };
}
