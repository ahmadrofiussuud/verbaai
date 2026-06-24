import React from 'react';
import { motion } from 'framer-motion';

export interface XPBarProps {
  currentXp: number;
  nextLevelXp: number;
  level: number;
  className?: string;
}

export const XPBar: React.FC<XPBarProps> = ({
  currentXp,
  nextLevelXp,
  level,
  className = '',
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round((currentXp / nextLevelXp) * 100)));

  return (
    <div className={`flex flex-col gap-2 w-full ${className}`}>
      {/* Label and Info */}
      <div className="flex justify-between items-center text-xs font-display font-bold">
        <span className="flex items-center gap-1 bg-brand-primary text-white text-[11px] px-2 py-0.5 rounded-full uppercase tracking-wider">
          Level {level}
        </span>
        <span className="font-mono text-gray-600">
          {currentXp} <span className="text-gray-400">/ {nextLevelXp} XP</span>
        </span>
      </div>

      {/* Progress Track */}
      <div className="relative w-full h-3 bg-gray-100 border border-gray-200/50 rounded-full overflow-hidden shadow-inner">
        {/* Shimmer Effect */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute top-0 bottom-0 left-0 bg-xp rounded-full shadow-[inset_0_-2px_0_rgba(0,0,0,0.15)] flex items-center justify-end overflow-hidden"
        >
          {/* Internal diagonal stripes/shimmer for a premium gamified look */}
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:16px_16px] animate-[shimmer_15s_infinite_linear]" />
        </motion.div>
      </div>
    </div>
  );
};
