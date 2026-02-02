import React from 'react';
import Link from 'next/link';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightElement?: React.ReactNode;
}

export const Header = ({ title, showBack = true, onBack, rightElement }: HeaderProps) => (
  <header className="px-6 md:px-10 pt-4 md:pt-6 pb-4 md:pb-6 flex justify-between items-center bg-white z-10">
    <div className="flex items-center space-x-2">
      {showBack && (
        <button 
          onClick={onBack}
          className="p-2 -ml-2 rounded-full cursor-pointer"
        >
          <span className="material-icons-round text-text-main-light dark:text-text-main-dark">arrow_back_ios_new</span>
        </button>
      )}
      {title && <h1 className="text-xl font-bold text-text-main-light dark:text-text-main-dark">{title}</h1>}
    </div>
    {rightElement}
  </header>
);
