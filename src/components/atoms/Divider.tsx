import React from 'react';

export interface DividerProps {
  text?: string;
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  text,
  className = '',
}) => {
  return (
    <div className={`w-full flex items-center gap-4 py-2 ${className}`}>
      <div className="flex-1 h-px bg-gray-200" />
      {text && (
        <span className="text-[11px] font-display font-semibold text-gray-400 uppercase tracking-wider select-none">
          {text}
        </span>
      )}
      {text && <div className="flex-1 h-px bg-gray-200" />}
    </div>
  );
};
