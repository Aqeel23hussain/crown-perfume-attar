import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
}

export function GlassPanel({
  children,
  glow = false,
  className,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={twMerge(
        clsx(
          'relative overflow-hidden rounded-2xl border transition-all duration-300',
          'bg-[#FBF9F4]/85 dark:bg-[#06231A]/85 backdrop-blur-xl',
          'border-[#C5A059]/30 dark:border-[#C5A059]/40',
          glow && 'shadow-[0_0_24px_-4px_rgba(197,160,89,0.35)]',
          className
        )
      )}
      {...props}
    >
      {/* Optical refraction sheen highlight */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/5 dark:from-white/5 dark:to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
