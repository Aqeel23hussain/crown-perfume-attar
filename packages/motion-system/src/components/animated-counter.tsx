'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/use-reduced-motion';

export interface AnimatedCounterProps {
  value: number; // e.g. number of items, rating, or integer paise
  isCurrency?: boolean; // If true, treats value as integer paise and renders as ₹X,XXX
  durationMs?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  isCurrency = false,
  durationMs = 800,
  className,
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState<number>(value);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const startValue = displayValue;
    const diff = value - startValue;
    if (diff === 0) return;

    const startTime = performance.now();

    const updateFrame = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + diff * eased);

      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(updateFrame);
      }
    };

    const frameId = requestAnimationFrame(updateFrame);
    return () => cancelAnimationFrame(frameId);
  }, [value, durationMs, prefersReducedMotion]);

  if (isCurrency) {
    // Value is integer paise (1 INR = 100 paise)
    const rupees = Math.floor(displayValue / 100);
    const formatted = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(rupees);

    return <span className={className}>{formatted}</span>;
  }

  return (
    <span className={className}>
      {new Intl.NumberFormat('en-IN').format(displayValue)}
    </span>
  );
}
