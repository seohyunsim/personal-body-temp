'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AnalysisProgress3DPage() {
  const [progress, setProgress] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 5;
      });
    }, 200);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        router.push('/analysis/result');
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [progress, router]);

  const dashoffset = 264 - (264 * progress) / 100;

  return (
    <div className="flex-1 min-h-screen flex flex-col items-center justify-center bg-white p-8 md:p-12">
      <div className="w-full max-w-sm flex flex-col items-center text-center space-y-12">
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle 
              className="text-gray-5 dark:text-gray-2" 
              cx="50" cy="50" fill="none" r="42" 
              stroke="currentColor" stroke-width="8"
            />
            <circle 
              className="transition-all duration-300 ease-out" 
              cx="50" cy="50" fill="none" r="42" 
              stroke="#141640" 
              stroke-dasharray="264" 
              stroke-dashoffset={dashoffset} 
              stroke-linecap="round" 
              stroke-width="8"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl font-bold text-primary tracking-tight">{progress}%</span>
          </div>
        </div>

        <div className="space-y-3 max-w-[280px]">
          <h1 className="ui-title">
            3D 모델링 진행 중
          </h1>
          <p className="ui-subtitle">
            올려주신 사진으로 3D 모델링을 진행하고 있어요..
          </p>
        </div>

        <div className="flex gap-2 justify-center pt-8">
          {[0, 1, 2].map((i) => (
            <div 
              key={i}
              className="w-2 h-2 rounded-full bg-primary animate-bounce" 
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
