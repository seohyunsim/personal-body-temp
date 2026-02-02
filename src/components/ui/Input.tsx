import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
}

export const Input = ({ label, helperText, className = '', ...props }: InputProps) => (
  <div className="w-full group">
    {label && (
      <label className="block ui-label mb-2">
        {label}
      </label>
    )}
    <div className="relative">
      <input 
        className={`block w-full px-4 py-4 md:py-5 bg-white border border-gray-4 rounded-2xl focus:border-accent-yellow focus:ring-0 focus:border-2 text-lg md:text-xl font-semibold text-text-main-light placeholder-gray-4 transition-colors caret-accent-yellow ${className}`}
        {...props}
      />
    </div>
    {helperText && (
      <p className="mt-2 ui-helper">
        {helperText}
      </p>
    )}
  </div>
);
