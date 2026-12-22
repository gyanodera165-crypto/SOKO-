import { useEffect, useState } from 'react';

/**
 * Simulated live-feed pulse. Increments every `intervalMs`
 * so prices can drift slightly — swap for a real streaming
 * feed (websocket / polling) when wiring live data.
 */
export function useLiveTick(intervalMs = 2600): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return tick;
}

/** Deterministic micro-drift around a base price, keyed by tick + seed */
export function drift(base: number, tick: number, seed: number, amplitude = 0.004): number {
  const wave = Math.sin(tick * 0.9 + seed * 1.7) * 0.6 + Math.sin(tick * 0.37 + seed) * 0.4;
  return base * (1 + wave * amplitude);
}
