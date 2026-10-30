'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useReducedMotion } from '../hooks/use-reduced-motion';
import { springs } from '../presets/springs';

export interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'goldOutline' | 'whatsapp';
  strength?: number;
  glow?: boolean;
}

export function MagneticButton({
  children,
  variant = 'primary',
  strength = 0.25,
  glow = false,
  className,
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !buttonRef.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const deltaX = (clientX - centerX) * strength;
    const deltaY = (clientY - centerY) * strength;

    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = 'relative inline-flex items-center justify-center font-medium tracking-wide uppercase px-7 py-3.5 rounded-lg text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none';

  const variantStyles = {
    primary: 'bg-gradient-to-r from-[#06231A] to-[#0B3026] text-[#FBF9F4] border border-[#C5A059]/40 shadow-lg hover:border-[#C5A059]',
    secondary: 'bg-[#C5A059] hover:bg-[#D4AF37] text-[#06231A] font-semibold border border-[#D4AF37] shadow-md',
    goldOutline: 'bg-transparent text-[#C5A059] border border-[#C5A059] hover:bg-[#C5A059]/10',
    whatsapp: 'bg-[#128C7E] hover:bg-[#075E54] text-white font-semibold border border-[#25D366]/40 shadow-md',
  };

  const activeSpring = prefersReducedMotion ? springs.reducedMotionInstant : springs.magnetic;

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={prefersReducedMotion ? undefined : { x: position.x, y: position.y }}
      transition={activeSpring}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      className={twMerge(
        clsx(
          baseStyles,
          variantStyles[variant],
          glow && 'shadow-[0_0_20px_rgba(197,160,89,0.35)]',
          className
        )
      )}
      {...(props as any)}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
