import React from 'react';
import { motion } from 'framer-motion';

export interface ProgressBarProps {
  value: number; // 0 to 100
  max?: number;  // defaults to 100
  showLabel?: boolean;
  color?: string; // Tailwind class, e.g., 'bg-brand-primary'
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  showLabel = false,
  color = 'bg-brand-primary',
  className = '',
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {showLabel && (
        <div className="flex justify-between text-xs font-semibold font-display text-gray-600">
          <span>Progres</span>
          <span className="font-mono">{percentage}%</span>
        </div>
      )}
      <div className="w-full h-2.5 bg-gray-100 border border-gray-200/50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
};
