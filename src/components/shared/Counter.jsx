'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

export default function Counter({ value, duration = 1.8, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value.replace(/[^0-9]/g, ''), 10);
    if (isNaN(end) || start === end) {
      setCount(value);
      return;
    }

    const totalMs = duration * 1000;
    const intervalMs = 20; // 50 fps update rate
    const steps = totalMs / intervalMs;
    const increment = end / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.floor(current));
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  // Format count with commas if numeric, else fallback to standard string
  const displayValue = typeof count === 'number' ? count.toLocaleString() : count;

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}{suffix}
    </span>
  );
}
