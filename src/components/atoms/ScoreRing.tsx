import React from 'react';
import { motion } from 'framer-motion';

export interface ScoreRingProps {
  score: number; // 0 to 100
  size?: number; // width/height in px, defaults to 120
  strokeWidth?: number; // defaults to 8
  animate?: boolean;
}

export const ScoreRing: React.FC<ScoreRingProps> = ({
  score,
  size = 120,
  strokeWidth = 8,
  animate = true,
}) => {
  const clampedScore = Math.min(100, Math.max(0, score));
  
  // Circle geometry
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  
  // Target stroke dash offset
  const offset = circumference - (clampedScore / 100) * circumference;

  // Determine color based on rating thresholds
  const getColor = (val: number) => {
    if (val < 60) return '#E17055'; // Danger Red
    if (val < 80) return '#FDCB6E'; // Warning Amber
    return '#00B894'; // Success Green
  };

  const ringColor = getColor(clampedScore);

  return (
    <div 
      className="relative flex items-center justify-center select-none"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        {/* Track Circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="transparent"
          stroke="#E4E2F5" // Neutral gray-200 border
          strokeWidth={strokeWidth}
        />
        {/* Animated Progress Circle */}
        {animate ? (
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            stroke={ringColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            strokeLinecap="round"
          />
        ) : (
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            stroke={ringColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        )}
      </svg>
      
      {/* Central Score Text */}
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="font-display font-bold leading-none text-gray-900" style={{ fontSize: size * 0.24 }}>
          {clampedScore}
        </span>
        <span className="font-display font-medium text-gray-400 mt-0.5" style={{ fontSize: size * 0.12 }}>
          /100
        </span>
      </div>
    </div>
  );
};
