import React from 'react';

export interface AvatarProps {
  src?: string;
  alt?: string;
  level?: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'User Avatar',
  level,
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-base',
    xl: 'w-20 h-20 text-lg',
  };

  const badgeSizeClasses = {
    sm: 'w-4 h-4 text-[9px] -bottom-0.5 -right-0.5 border',
    md: 'w-5 h-5 text-[10px] -bottom-1 -right-1 border-2',
    lg: 'w-6 h-6 text-xs -bottom-1 -right-1 border-2',
    xl: 'w-7 h-7 text-xs -bottom-1.5 -right-1.5 border-2',
  };

  // Fallback initial
  const initials = alt ? alt.substring(0, 2).toUpperCase() : 'U';

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Avatar Image / Fallback Container */}
      <div className={`rounded-full overflow-hidden border border-gray-200 bg-brand-xlight flex items-center justify-center font-display font-bold text-brand-primary ${sizeClasses[size]}`}>
        {src ? (
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
            onError={(e) => {
              // Hide image on error to show initials
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <span>{initials}</span>
        )}
      </div>

      {/* Level Badge Overlay */}
      {level !== undefined && (
        <span className={`absolute bg-brand-primary text-white font-display font-extrabold rounded-full flex items-center justify-center border-white shadow-sm ${badgeSizeClasses[size]}`}>
          {level}
        </span>
      )}
    </div>
  );
};
