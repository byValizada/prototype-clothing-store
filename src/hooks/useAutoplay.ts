import { useCallback, useEffect, useEffectEvent, useState } from 'react';

/** Keep in step with the `fill` animation of .timebar in style.css. */
const INTERVAL_MS = 5000;

/**
 * Calls `onAdvance` every five seconds while `active`.
 * `cycle` changes whenever the wait starts again, so it can key the progress line.
 */
export function useAutoplay(active: boolean, onAdvance: () => void) {
  const [cycle, setCycle] = useState(0);
  const restart = useCallback(() => setCycle((n) => n + 1), []);
  const advance = useEffectEvent(onAdvance);

  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => {
      advance();
      restart();
    }, INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [active, cycle, restart]);

  return { cycle, restart };
}
