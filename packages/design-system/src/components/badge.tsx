import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface LuxuryBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'gold' | 'emerald' | 'ivory' | 'outline';
  size?: 'sm' | 'md';
  arabicLabel?: string;
}

export function LuxuryBadge({
  children,
  variant = 'gold',
  size = 'md',
  arabicLabel,
  className,
  ...props
}: LuxuryBadgeProps) {
  const baseStyles = 'inline-flex items-center gap-1.5 font-medium tracking-wider uppercase transition-colors';
  
  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 rounded',
    md: 'text-xs px-2.5 py-1 rounded-md',
  };

  const variantStyles = {
    gold: 'bg-gradient-to-r from-[#D4AF37]/20 to-[#C5A059]/30 text-[#C5A059] border border-[#C5A059]/40 dark:text-[#E9D7A6]',
    emerald: 'bg-[#06231A] text-[#FBF9F4] border border-[#3A8C76]/40 dark:bg-[#0B3026]',
    ivory: 'bg-[#FBF9F4] text-[#1A120B] border border-[#EDE4D3] shadow-sm',
    outline: 'border border-[#C5A059]/50 text-[#C5A059] hover:bg-[#C5A059]/10',
  };

  return (
    <span
      className={twMerge(clsx(baseStyles, sizeStyles[size], variantStyles[variant], className))}
      {...props}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      <span>{children}</span>
      {arabicLabel && (
        <span className="font-serif normal-case opacity-90 text-[11px] ml-1">
          {arabicLabel}
        </span>
      )}
    </span>
  );
}
