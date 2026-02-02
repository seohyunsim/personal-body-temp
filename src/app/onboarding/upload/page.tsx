'use client';

import React, { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Header } from '@/components/layout/Header';

function PhotoUploadContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'upload';

  const [photos, setPhotos] = useState<{ [key: string]: string | null }>({
    front: null,
    side: null,
    back: null,
  });

  const handleNext = () => {
    if (photos.front) {
      router.push('/onboarding/status');
    }
  };

  const sections = [
    { id: 'front', label: '정면', required: true, icon: 'add_a_photo' },
    { id: 'side', label: '측면', required: false, icon: 'add' },
    { id: 'back', label: '후면', required: false, icon: 'add' },
  ];

  return (
    <div className="flex-1 min-h-screen flex flex-col">
      <Header onBack={() => router.back()} />
      <ProgressBar progress={88} />
      
      <main className="flex-1 px-6 md:px-10 py-6 md:py-8 space-y-6 overflow-y-auto no-scrollbar pb-10">
        <div className="space-y-1 mb-10 animate-in fade-in slide-in-from-bottom-3 duration-700">
          <h2 className="ui-title mb-3">
            정확한 분석을 위해<br/>
            전신 사진을 등록해주세요
          </h2>
          <p className="ui-subtitle">
            {type === 'camera' ? '가이드에 맞춰 사진을 직접 촬영해주세요.' : '앨범에서 분석할 전신 사진을 불러오세요.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:gap-8">
          {sections.map((section) => (
            <div key={section.id} className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <span className="text-[16px] font-semibold text-text-main-light dark:text-text-main-dark">
                  {section.label}
                </span>
                {section.required && (
                  <span className="text-[14px] text-primary font-bold bg-accent-yellow px-2 py-0.5 rounded-md">
                    필수
                  </span>
                )}
              </div>
              <label 
                className={`group relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-2xl transition-all cursor-pointer overflow-hidden ${
                  section.required && !photos[section.id]
                    ? 'border-accent-yellow bg-accent-yellow/5'
                    : 'border-gray-4 dark:border-gray-2 bg-gray-5 dark:bg-gray-2/50'
                }`}
              >
                <input 
                  type="file" 
                  className="hidden" 
                  accept="image/*"
                  capture={type === 'camera' ? 'user' : undefined}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setPhotos({ ...photos, [section.id]: URL.createObjectURL(file) });
                    }
                  }}
                />
                
                {photos[section.id] ? (
                  <img 
                    src={photos[section.id]!} 
                    alt={section.label} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
                      <span className="material-icons-round text-[120px] text-primary dark:text-white">
                        person
                      </span>
                    </div>
                    <div className="z-10 flex flex-col items-center gap-2 group-hover:scale-105 transition-transform">
                      <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-2 shadow-sm flex items-center justify-center ring-1 ring-gray-4 dark:ring-gray-2">
                        <span className={`material-icons-round text-xl ${section.id === 'front' ? 'text-accent-yellow' : 'text-gray-3'}`}>
                          {section.icon}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">
                        사진 추가하기
                      </span>
                    </div>
                  </>
                )}
              </label>
            </div>
          ))}
        </div>
      </main>

      <div className="mt-8 w-full p-6 md:p-8 bg-white">
        <Button 
          variant="yellow" 
          disabled={!photos.front}
          onClick={handleNext}
        >
          업로드 완료
        </Button>
      </div>
    </div>
  );
}

export default function PhotoUploadPage() {
  return (
    <Suspense fallback={<div className="flex-1 min-h-screen" />}>
      <PhotoUploadContent />
    </Suspense>
  );
}
