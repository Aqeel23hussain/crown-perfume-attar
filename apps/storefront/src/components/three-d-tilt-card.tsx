'use client';

import React from 'react';

interface ThreeDTiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
}

/**
 * Apple-style GPU-composited luxury card wrapper.
 * Uses pure CSS transitions instead of per-pixel mousemove React state updates
 * to eliminate main-thread lag across large product grids.
 */
export function ThreeDTiltCard({
  children,
  className = '',
}: ThreeDTiltCardProps) {
  return (
    <div
      className={`relative overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(212,175,55,0.18)] ${className}`}
    >
      {children}
    </div>
  );
}
