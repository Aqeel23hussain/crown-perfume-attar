import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface LuxuryCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'elevated' | 'glass' | 'emerald' | 'outlined';
  archTop?: boolean;
}

export function LuxuryCard({
  children,
  variant = 'elevated',
  archTop = false,
  className,
  ...props
}: LuxuryCardProps) {
  const baseStyles = 'relative transition-all duration-300';
  
  const archStyles = archTop ? 'rounded-t-[28px] rounded-b-xl' : 'rounded-xl';

  const variantStyles = {
    elevated: 'bg-[#FDFBF7] dark:bg-[#0B3026] text-[#1A120B] dark:text-[#FBF9F4] border border-[#C5A059]/25 shadow-md hover:shadow-xl hover:border-[#C5A059]/60',
    glass: 'bg-[#FBF9F4]/80 dark:bg-[#06231A]/80 backdrop-blur-md text-[#1A120B] dark:text-[#FBF9F4] border border-[#C5A059]/30 shadow-lg',
    emerald: 'bg-[#06231A] text-[#FBF9F4] border border-[#C5A059]/40 shadow-xl',
    outlined: 'bg-transparent border border-[#C5A059]/50 hover:border-[#C5A059]',
  };

  return (
    <div
      className={twMerge(clsx(baseStyles, archStyles, variantStyles[variant], className))}
      {...props}
    >
      {/* Subtle top gold accent line */}
      <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/50 to-transparent pointer-events-none" />
      {children}
    </div>
  );
}
