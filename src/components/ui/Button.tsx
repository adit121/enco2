import React, { useState, useRef, Component } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ghost' | 'white';
  className?: string;
  onClick?: () => void;
  withArrow?: boolean;
  href?: string;
}
export function Button({
  children,
  variant = 'primary',
  className = '',
  onClick,
  withArrow = false,
  href
}: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({
    x: 0,
    y: 0
  });
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.15; // Magnetic strength
    const y = (e.clientY - (top + height / 2)) * 0.15;
    setPosition({
      x,
      y
    });
  };
  const handleMouseLeave = () => {
    setPosition({
      x: 0,
      y: 0
    });
  };
  const baseStyles =
  'relative inline-flex items-center justify-center px-8 py-4 text-sm font-bold tracking-widest uppercase transition-all duration-300 font-barlow group overflow-hidden';
  const variants = {
    primary:
    'bg-[#e8194b] text-white hover:bg-[#c91440] shadow-lg shadow-red-500/20 hover:shadow-red-500/40',
    outline:
    'border-2 border-[#1a1d2e] text-[#1a1d2e] hover:bg-[#1a1d2e] hover:text-white',
    ghost: 'text-[#1a1d2e] hover:text-[#e8194b]',
    white: 'bg-white text-[#1a1d2e] hover:bg-gray-100 shadow-lg'
  };
  const Component = href ? motion.a : motion.button;
  const props = href ?
  {
    href
  } :
  {
    onClick
  };
  return (
    // @ts-ignore
    <Component
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        x: position.x,
        y: position.y
      }}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 15,
        mass: 0.1
      }}>

      <span className="relative z-10 flex items-center gap-2">
        {children}
        {withArrow &&
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        }
      </span>

      {/* Shine effect on hover */}
      <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
    </Component>);

}