import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, hover = true, onClick }: CardProps) {
  const cardClasses = clsx(
    'bg-white rounded-xl shadow-lg border border-gray-100',
    hover && 'hover:shadow-xl transition-shadow duration-300',
    onClick && 'cursor-pointer',
    className
  );

  const CardComponent = onClick ? motion.div : 'div';
  const motionProps = onClick ? {
    whileHover: { scale: 1.02, y: -2 },
    whileTap: { scale: 0.98 },
    onClick
  } : {};

  return (
    <CardComponent className={cardClasses} {...motionProps}>
      {children}
    </CardComponent>
  );
}