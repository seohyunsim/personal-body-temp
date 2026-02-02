import React from 'react';

export const ProgressBar = ({ progress }: { progress: number }) => (
  <div className="w-full h-1 bg-gray-5 dark:bg-gray-2">
    <div 
      className="h-full bg-primary transition-all duration-500 ease-out rounded-r-full"
      style={{ width: `${progress}%` }}
    />
  </div>
);
