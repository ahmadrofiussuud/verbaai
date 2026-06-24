import React from 'react';

export interface SkeletonProps {
  variant?: 'text' | 'circle' | 'rect';
  width?: string | number;
  height?: string | number;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'rect',
  width,
  height,
  className = '',
}) => {
  const getShapeClass = () => {
    switch (variant) {
      case 'circle':
        return 'rounded-full';
      case 'text':
        return 'rounded-sm h-4 w-3/4 mb-2';
      case 'rect':
      default:
        return 'rounded-md';
    }
  };

  const style: React.CSSProperties = {
    width: width !== undefined ? width : undefined,
    height: height !== undefined ? height : (variant === 'text' ? undefined : '100%'),
  };

  return (
    <div
      style={style}
      className={`relative overflow-hidden bg-gray-200 animate-pulse ${getShapeClass()} ${className}`}
    >
      {/* Shimmer sweep effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite_linear]" />
    </div>
  );
};
