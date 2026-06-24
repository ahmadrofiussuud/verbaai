import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  multiline?: boolean;
  rows?: number;
  maxChar?: number;
}

export const Input = React.forwardRef<HTMLInputElement & HTMLTextAreaElement, InputProps>(
  ({ label, helperText, error, multiline = false, rows = 4, maxChar, className = '', onChange, value, ...props }, ref) => {
    const charCount = value ? String(value).length : 0;
    const isOverLimit = maxChar ? charCount > maxChar : false;

    const baseInputClasses = `w-full px-4 py-2.5 font-body text-sm text-gray-900 placeholder-gray-400 bg-white border rounded-sm transition-all duration-base ease-smooth focus:outline-none focus:ring-2 focus:ring-brand-primary/20 ${
      error
        ? 'border-danger focus:border-danger focus:ring-danger/20'
        : 'border-gray-200 focus:border-brand-primary'
    }`;

    return (
      <div className={`flex flex-col gap-1.5 w-full ${className}`}>
        {/* Label and Count */}
        <div className="flex justify-between items-center">
          {label && (
            <label className="font-display text-xs font-semibold text-gray-900">
              {label}
            </label>
          )}
          {maxChar && (
            <span className={`text-[11px] font-mono ${isOverLimit ? 'text-danger font-bold' : 'text-gray-400'}`}>
              {charCount}/{maxChar}
            </span>
          )}
        </div>

        {/* Input Field */}
        {multiline ? (
          <textarea
            ref={ref}
            rows={rows}
            value={value}
            onChange={onChange}
            className={`${baseInputClasses} resize-y`}
            {...props}
          />
        ) : (
          <input
            ref={ref}
            value={value}
            onChange={onChange}
            className={baseInputClasses}
            {...props}
          />
        )}

        {/* Helper or Error Message */}
        {(error || helperText) && (
          <p className={`text-[11px] font-medium ${error ? 'text-danger' : 'text-gray-600'}`}>
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
