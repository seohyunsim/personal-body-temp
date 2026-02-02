'use client';

import React, { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Header } from '@/components/layout/Header';

function PhotoGuideContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'upload';

  const guides = [
    '전신이 한 화면에 들어오게',
    '머리부터 발끝까지 포함',
    '정면, 눈높이에서 촬영',
    '자연스러운 정자세 유지',
    '양발은 어깨 너비로',
    '팔은 몸 옆으로 편하게',
    '몸을 비틀지 않기',
    '실루엣이 잘 보이는 옷',
  ];

  const examples = [
    { label: '정면', icon: 'accessibility_new' },
    { label: '측면', icon: 'accessibility' },
    { label: '후면', icon: 'accessibility_new' },
  ];

  return (
    <div className="flex-1 min-h-screen flex flex-col">
      <Header onBack={() => router.back()} />
      <ProgressBar progress={75} />
      
      <main className="flex-1 px-6 md:px-10 pt-6 md:pt-8 pb-10 flex flex-col overflow-y-auto no-scrollbar">
        <div className="mb-10 animate-in fade-in slide-in-from-bottom-3 duration-700">
          <h1 className="ui-title mb-3">
            정확한 분석을 위해<br/>
            가이드를 꼭 확인해주세요.
          </h1>
          <p className="ui-subtitle">
            촬영된 사진은 분석 목적으로만 사용되며 안전하게 보호됩니다.
          </p>
        </div>

        <div className="ui-card p-6 md:p-8 mb-10">
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-flex items-center justify-center w-8 h-8 text-primary">
              <span className="material-icons-round text-base">check_circle</span>
            </span>
            <h2 className="text-[20px] font-semibold text-text-main-light dark:text-text-main-dark">
              업로드 자세 가이드
            </h2>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 w-[90%] mx-auto">
            {guides.map((text, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-yellow-3 text-primary text-[14px] font-semibold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <p className="text-[16px] text-text-main-light dark:text-text-sub-dark leading-relaxed">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[16px] font-semibold text-text-sub-light dark:text-text-sub-dark">
              예시 이미지
            </h3>
            <span className="text-[16px] text-text-sub-light dark:text-text-sub-dark">
              정면·측면·후면
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {examples.map((ex, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="ui-card-soft w-full aspect-[3/4] rounded-2xl border-2 flex flex-col items-center justify-center overflow-hidden relative">
                  <span className="material-icons-round text-5xl text-primary opacity-40">
                    {ex.icon}
                  </span>
                  <span className="absolute bottom-2 text-[12px] font-semibold text-primary bg-white/80 px-2 py-0.5 rounded-full">
                    {ex.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1" />

      </main>

      <div className="mt-8 w-full p-6 md:p-8 bg-white">
        <Button
          variant="yellow"
          onClick={() => router.push(`/onboarding/upload?type=${type}`)}
        >
          이해했어요
        </Button>
      </div>
    </div>
  );
}

export default function PhotoGuidePage() {
  return (
    <Suspense fallback={<div className="flex-1 min-h-screen" />}>
      <PhotoGuideContent />
    </Suspense>
  );
}
