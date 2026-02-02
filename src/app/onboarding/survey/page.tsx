'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Header } from '@/components/layout/Header';

export default function SurveyPage() {
  const router = useRouter();
  const [survey, setSurvey] = useState({
    ratio: 'fat',
    texture: 'firm',
    gravity: 'upper',
  });

  const handleNext = () => {
    if (survey.ratio && survey.gravity) {
      router.push('/onboarding/method');
    }
  };

  const ratioOptions = [
    { id: 'fat', label: '지방', emoji: '💧' },
    { id: 'muscle', label: '근육', emoji: '💪' },
    { id: 'bone', label: '뼈', emoji: '🦴' },
  ];

  const textureOptions = [
    { id: 'soft', label: '말랑' },
    { id: 'firm', label: '탄탄' },
    { id: 'hard', label: '단단' },
  ];

  const gravityOptions = [
    { id: 'upper', label: '상체', icon: 'vertical_align_top' },
    { id: 'lower', label: '하체', icon: 'vertical_align_bottom' },
    { id: 'balanced', label: '균형', icon: 'import_export' },
  ];

  return (
    <div className="flex-1 min-h-screen flex flex-col">
      <Header onBack={() => router.back()} />
      <ProgressBar progress={50} />
      
      <main className="flex-1 px-6 md:px-10 pt-10 md:pt-12 pb-10 flex flex-col overflow-y-auto no-scrollbar">
        <header className="mb-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <h1 className="ui-title mb-3">
            분석에 필요한 기본적인<br/>
            정보를 수집할게요
          </h1>
          <p className="ui-subtitle">
            정확도를 높이는 과정이라 꼭 필요해요!<br/>
            솔직하게 답변해 주시면 더 좋아요.
          </p>
        </header>

        <div className="space-y-10 md:space-y-12">
          <section className="space-y-4">
            <h2 className="text-lg font-semibold flex items-center text-text-main-light dark:text-text-main-dark">
              <span className="w-1.5 h-6 bg-accent-yellow rounded-full mr-3"></span>
              다음 중 어떤 비율이 가장 높나요?
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {ratioOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSurvey({ ...survey, ratio: opt.id })}
                  className={`h-[100px] w-full rounded-2xl border-2 flex flex-col items-center justify-center transition-all ${
                    survey.ratio === opt.id 
                      ? 'bg-yellow-3 border-accent-yellow text-primary dark:bg-yellow-3 dark:text-accent-yellow' 
                      : 'bg-gray-5 dark:bg-gray-2 border-transparent text-text-sub-light dark:text-text-sub-dark'
                  }`}
                >
                  <span className="text-4xl mb-1">{opt.emoji}</span>
                  <span className="font-medium text-base">{opt.label}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold flex items-center text-text-main-light dark:text-text-main-dark">
              <span className="w-1.5 h-6 bg-accent-yellow rounded-full mr-3"></span>
              살의 촉감은 어떤 편인가요?
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {textureOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSurvey({ ...survey, texture: opt.id })}
                  className={`h-[70px] w-full rounded-2xl border-2 flex items-center justify-center transition-all ${
                    survey.texture === opt.id 
                      ? 'bg-yellow-3 border-accent-yellow text-primary dark:bg-yellow-3 dark:text-accent-yellow' 
                      : 'bg-gray-5 dark:bg-gray-2 border-transparent text-text-sub-light dark:text-text-sub-dark'
                  }`}
                >
                  <span className="font-medium text-base">{opt.label}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold flex items-center text-text-main-light dark:text-text-main-dark">
              <span className="w-1.5 h-6 bg-accent-yellow rounded-full mr-3"></span>
              무게중심이 어디에 더 집중되어 있나요?
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {gravityOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSurvey({ ...survey, gravity: opt.id })}
                  className={`h-[100px] w-full rounded-2xl border-2 flex flex-col items-center justify-center transition-all ${
                    survey.gravity === opt.id 
                      ? 'bg-yellow-3 border-accent-yellow text-primary dark:bg-yellow-3 dark:text-accent-yellow' 
                      : 'bg-gray-5 dark:bg-gray-2 border-transparent text-text-sub-light dark:text-text-sub-dark'
                  }`}
                >
                  <span className="material-icons-round text-3xl mb-1">{opt.icon}</span>
                  <span className="font-medium text-base">{opt.label}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="flex-1" />

      </main>

      <div className="mt-8 w-full p-6 md:p-8 bg-white">
        <Button 
          variant="yellow" 
          disabled={!survey.ratio || !survey.gravity}
          onClick={handleNext}
        >
          완료했어요
        </Button>
      </div>
    </div>
  );
}
