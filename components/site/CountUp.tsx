'use client';

import { useEffect, useState } from 'react';
import { useSeen } from './useSeen';

const DURATION_MS = 900;

/** Counts up to the number when it is first seen. */
export function CountUp({ to }: { to: number }) {
  const { ref, seen } = useSeen<HTMLSpanElement>(0.6);
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(to);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / DURATION_MS));
      setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, to]);

  return <span ref={ref}>{value}</span>;
}
