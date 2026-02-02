import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'yellow' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = true, 
  className = '', 
  ...props 
}: ButtonProps) => {
  const baseStyles = 'rounded-xl font-bold transition-all active:scale-[0.98] flex items-center justify-center';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-dark shadow-lg',
    yellow: 'bg-accent-yellow text-primary shadow-lg shadow-accent-yellow/20',
    outline: 'border border-gray-4 dark:border-gray-2 bg-transparent text-text-main-light dark:text-text-main-dark'
  };

  const sizes = {
    sm: 'py-2 px-4 text-sm md:py-3 md:px-5 md:text-base',
    md: 'py-4 px-6 text-[18px] md:py-5 md:px-7 md:text-[18px]',
    lg: 'py-5 px-8 text-lg md:py-6 md:px-10 md:text-xl'
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className} disabled:opacity-50`}
      {...props}
    >
      {children}
    </button>
  );
};
