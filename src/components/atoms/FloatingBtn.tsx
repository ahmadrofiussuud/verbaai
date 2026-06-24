import React from 'react';
import { HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export interface FloatingBtnProps {
  onClick?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

export const FloatingBtn: React.FC<FloatingBtnProps> = ({
  onClick,
  icon = <HelpCircle className="w-6 h-6 text-white" />,
  className = '',
}) => {
  return (
    <div className={`fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 flex items-center gap-2 group ${className}`}>
      {/* Tooltip Label */}
      <span className="hidden sm:inline-block px-3 py-1.5 bg-gray-900/95 text-white text-xs font-display font-bold rounded-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none shadow-md">
        Pusat Bantuan
      </span>
      
      <div className="relative w-14 h-14">
        {/* Infinite pulse background ring */}
        <div className="absolute inset-0 rounded-full bg-brand-primary animate-[ping_2s_infinite] opacity-25" />
        
        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClick}
          className="relative flex items-center justify-center bg-brand-primary hover:bg-brand-dark w-14 h-14 rounded-full shadow-lg text-white border border-transparent focus:outline-none focus:ring-4 focus:ring-brand-primary/30 transition-all"
          aria-label="Bantuan"
        >
          {icon}
        </motion.button>
      </div>
    </div>
  );
};
