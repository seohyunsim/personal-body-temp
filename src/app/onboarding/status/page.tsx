'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Header } from '@/components/layout/Header';
import { ProgressBar } from '@/components/ui/ProgressBar';

export default function PhotoStatusPage() {
  const router = useRouter();

  interface PhotoStatus {
    id: string;
    label: string;
    status: 'success' | 'error';
    image: string | null;
    errorMsg?: string;
  }

  const photos: PhotoStatus[] = [
    { id: 'front', label: '정면', status: 'success', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400' },
    { id: 'side', label: '측면', status: 'success', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400' },
    { id: 'back', label: '후면', status: 'success', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400' },
  ];

  const hasError = photos.some(p => p.status === 'error');

  return (
    <div className="flex-1 min-h-screen flex flex-col">
      <Header onBack={() => router.back()} />
      <ProgressBar progress={95} />
      
      <main className="flex-1 px-5 md:px-10 pt-2 md:pt-6 pb-10 overflow-y-auto no-scrollbar">
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-3 duration-700">
          <h2 className="ui-title mb-2">
            촬영된 이미지를<br/>확인해주세요
          </h2>
          <p className="ui-subtitle">
            정확한 분석을 위해 가이드에 맞게 촬영되었는지 확인이 필요해요.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {photos.map((p) => (
            <div key={p.id} className="flex flex-col items-center">
              <div className={`ui-card-soft w-full aspect-[3/4] rounded-2xl border-2 flex flex-col items-center justify-center overflow-hidden relative ${
                p.status === 'error' ? 'border-yellow-2' : 'border-gray-4 dark:border-gray-2'
              }`}>
                {p.image ? (
                  <>
                    <img src={p.image} alt={p.label} className="w-full h-full object-cover" />
                  </>
                ) : (
                  <div className="relative z-10 bg-white/90 dark:bg-black/60 backdrop-blur-sm p-3 rounded-xl shadow-sm border border-yellow-2 text-center">
                    <span className="material-icons-round text-yellow-1 text-2xl mb-1">error_outline</span>
                    <p className="text-yellow-1 font-bold text-[12px] mb-1">{p.errorMsg}</p>
                    <p className="text-[12px] text-text-sub-light dark:text-gray-3">다시 촬영</p>
                  </div>
                )}
              </div>
              <div className="mt-3 w-full flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`text-[16px] font-semibold ${p.status === 'error' ? 'text-yellow-1' : 'text-text-main-light dark:text-text-main-dark'}`}>
                    {p.label}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                      p.status === 'error' ? 'ui-chip-warning' : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {p.status === 'error' ? '확인 필요' : '사용가능'}
                  </span>
                </div>
                <button 
                  onClick={() => router.push('/onboarding/upload')}
                  className={`text-[14px] font-semibold px-3 py-1.5 rounded-lg transition ${
                    p.status === 'error'
                    ? 'bg-yellow-1 text-black'
                    : 'bg-gray-5 dark:bg-gray-2 text-text-sub-light dark:text-text-sub-dark'
                  }`}
                >
                  재촬영
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <div className="mt-8 w-full p-6 md:p-8 bg-white">
        <Button 
          variant={hasError ? 'outline' : 'yellow'} 
          disabled={hasError}
          onClick={() => router.push('/analysis/progress-3d')}
        >
          {hasError ? '오류 항목을 수정해주세요' : '이대로 진행하기'}
        </Button>
        {hasError && (
          <p className="text-center text-xs text-yellow-1 mt-3 font-medium">
            * 오류 항목을 수정해야 완료할 수 있습니다
          </p>
        )}
      </div>
    </div>
  );
}
