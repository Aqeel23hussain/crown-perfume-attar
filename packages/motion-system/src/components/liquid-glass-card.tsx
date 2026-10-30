'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useReducedMotion } from '../hooks/use-reduced-motion';
import { springs } from '../presets/springs';

export interface LiquidGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  archTop?: boolean;
  enableTilt?: boolean;
}

export function LiquidGlassCard({
  children,
  archTop = false,
  enableTilt = true,
  className,
  ...props
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !enableTilt || !cardRef.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();

    const x = (clientX - left) / width;
    const y = (clientY - top) / height;

    const rotateX = (0.5 - y) * 12; // max tilt 6 deg
    const rotateY = (x - 0.5) * 12;

    setRotate({ x: rotateX, y: rotateY });
    setSpotlight({ x: x * 100, y: y * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  const archStyles = archTop ? 'rounded-t-[32px] rounded-b-xl' : 'rounded-2xl';

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        prefersReducedMotion || !enableTilt
          ? undefined
          : { rotateX: rotate.x, rotateY: rotate.y }
      }
      transition={springs.cardTilt}
      style={{ transformStyle: 'preserve-3d' }}
      className={twMerge(
        clsx(
          'relative overflow-hidden border transition-shadow duration-300',
          'bg-[#FDFBF7]/85 dark:bg-[#06231A]/85 backdrop-blur-xl',
          'border-[#C5A059]/30 hover:border-[#C5A059]/70',
          'shadow-lg hover:shadow-2xl',
          archStyles,
          className
        )
      )}
      {...(props as any)}
    >
      {/* Dynamic Gold Spotlight Reflection */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(400px circle at ${spotlight.x}% ${spotlight.y}%, rgba(197, 160, 89, 0.22), transparent 80%)`,
        }}
      />

      {/* Decorative top gold hairline */}
      <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/60 to-transparent pointer-events-none" />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
