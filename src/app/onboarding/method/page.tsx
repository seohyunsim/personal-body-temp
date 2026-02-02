'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { ProgressBar } from '@/components/ui/ProgressBar';

export default function MethodSelectPage() {
  const router = useRouter();

  const methods = [
    {
      id: 'upload',
      title: '이미지 업로드',
      icon: 'photo_library',
      description: '갤러리에서 사진 선택',
    },
    {
      id: 'camera',
      title: '직접 촬영',
      icon: 'camera_alt',
      description: '카메라로 바로 촬영',
    },
  ];

  return (
    <div className="flex-1 min-h-screen flex flex-col">
      <Header onBack={() => router.back()} />
      <ProgressBar progress={63} />
      
      <main className="flex-1 px-6 md:px-10 pt-8 md:pt-10 pb-10 md:pb-12 flex flex-col">
        <header className="mb-10 animate-in fade-in slide-in-from-bottom-3 duration-700">
          <h1 className="ui-title mb-3">
            이제 가장 중요한<br/>
            신체의 비율을 측정할게요
          </h1>
        </header>

        <div className="flex-1 flex flex-col gap-5 md:gap-6 justify-center">
          {methods.map((method) => {
            const isComingSoon = method.id === 'camera';
            return (
            <button
              key={method.id}
              onClick={() => router.push(`/onboarding/guide?type=${method.id}`)}
              disabled={isComingSoon}
              className={`group relative w-full h-[300px] ui-card-soft p-8 md:p-10 text-left transition-all duration-300 active:scale-[0.98] border-2 border-transparent shadow-soft ${
                isComingSoon ? 'bg-navy-3 cursor-not-allowed' : 'hover:scale-[1.02] hover:border-gray-3'
              }`}
            >
              {isComingSoon && (
                <div className="absolute inset-0 rounded-[24px] bg-navy-3 flex items-center justify-center z-10">
                  <span className="text-primary text-[32px] font-semibold">준비중</span>
                </div>
              )}
              <div className="flex flex-col items-center justify-center gap-4 h-full">
                <div className="w-16 h-16 rounded-full bg-white dark:bg-gray-2 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                  <span className={`material-icons-round text-3xl text-primary dark:text-accent-yellow ${method.id === 'camera' ? 'opacity-50' : ''}`}>
                    {method.icon}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className={`text-xl font-semibold transition-colors ${method.id === 'camera' ? 'text-gray-4' : 'text-text-main-light dark:text-text-main-dark group-hover:text-primary dark:group-hover:text-accent-yellow'}`}>
                    {method.title}
                  </span>
                  <span className={`text-sm ${method.id === 'camera' ? 'text-gray-4' : 'text-text-sub-light dark:text-text-sub-dark'}`}>
                    {method.description}
                  </span>
                </div>
              </div>
            </button>
          )})}
        </div>

      </main>
    </div>
  );
}
