import React from 'react';
import { motion } from 'framer-motion';

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'> {
  variant?: 'base' | 'interactive' | 'flat';
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = 'base',
  children,
  className = '',
  ...props
}) => {
  const baseClasses = 'bg-white rounded-md border border-gray-200 text-gray-900 transition-shadow duration-base ease-smooth overflow-hidden';

  const variantClasses = {
    base: 'shadow-sm',
    flat: 'shadow-none border border-gray-200',
    interactive: 'shadow-sm hover:shadow-md cursor-pointer',
  };

  if (variant === 'interactive') {
    return (
      <motion.div
        whileHover={{ y: -3, scale: 1.005 }}
        whileTap={{ scale: 0.995 }}
        className={`${baseClasses} ${variantClasses.interactive} ${className}`}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
};
