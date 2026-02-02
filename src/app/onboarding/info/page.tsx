'use client';

import React, { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Header } from '@/components/layout/Header';

function BasicInfoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const name = searchParams.get('name') || '고객';

  const [info, setInfo] = useState({
    height: '',
    weight: '',
    gender: 'female',
    ageGroup: '30s',
  });

  const handleNext = () => {
    if (info.height && info.weight) {
      router.push('/onboarding/survey');
    }
  };

  return (
    <div className="flex-1 min-h-screen flex flex-col">
      <Header onBack={() => router.back()} />
      <ProgressBar progress={38} />
      
      <main className="flex-1 px-6 md:px-10 pt-10 md:pt-12 pb-10 flex flex-col overflow-y-auto no-scrollbar">
        <div className="mb-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <h1 className="ui-title mb-3">
            분석에 필요한 기본적인<br/>정보를 수집할게요
          </h1>
          <p className="ui-subtitle">
            {name}님, 정확도를 높이는 과정이라 꼭 필요해요!<br/>
            입력하신 정보는 분석 목적으로만 사용됩니다.
          </p>
        </div>

        <div className="space-y-8 md:space-y-10">
          <div className="flex gap-4 md:gap-6">
            <div className="flex-1">
              <label className="block ui-label mb-2">키</label>
              <div className="relative">
                <input 
                  type="number"
                  placeholder="0"
                  className="w-full bg-white border border-gray-4 focus:border-accent-yellow focus:ring-0 focus:border-2 rounded-2xl py-4 md:py-5 px-4 text-lg font-medium text-right pr-12 text-text-main-light placeholder-gray-4 transition-all"
                  value={info.height}
                  onChange={(e) => setInfo({ ...info, height: e.target.value })}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-text-sub-light dark:text-text-sub-dark font-medium">cm</span>
              </div>
            </div>
            <div className="flex-1">
              <label className="block ui-label mb-2">체중</label>
              <div className="relative">
                <input 
                  type="number"
                  placeholder="0"
                  className="w-full bg-white border border-gray-4 focus:border-accent-yellow focus:ring-0 focus:border-2 rounded-2xl py-4 md:py-5 px-4 text-lg font-medium text-right pr-12 text-text-main-light placeholder-gray-4 transition-all"
                  value={info.weight}
                  onChange={(e) => setInfo({ ...info, weight: e.target.value })}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-text-sub-light dark:text-text-sub-dark font-medium">kg</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block ui-label mb-3">성별</label>
            <div className="grid grid-cols-2 gap-3">
              {['female', 'male'].map((g) => (
                <button
                  key={g}
                  onClick={() => setInfo({ ...info, gender: g })}
                  className={`h-[70px] md:h-[70px] flex items-center justify-center rounded-2xl border-2 font-medium text-base transition-all ${
                    info.gender === g 
                      ? 'bg-yellow-3 border-accent-yellow text-primary dark:bg-yellow-3 dark:text-accent-yellow' 
                      : 'bg-gray-5 dark:bg-gray-2 border-transparent text-text-sub-light dark:text-text-sub-dark'
                  }`}
                >
                  {g === 'female' ? '여성' : '남성'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block ui-label mb-3">연령대</label>
            <div className="grid grid-cols-4 gap-2">
              {['20s', '30s', '40s', '50s+'].map((a) => (
                <button
                  key={a}
                  onClick={() => setInfo({ ...info, ageGroup: a })}
                  className={`h-[70px] md:h-[70px] flex items-center justify-center rounded-xl border-2 text-base font-medium transition-all ${
                    info.ageGroup === a 
                      ? 'bg-yellow-3 border-accent-yellow text-primary dark:bg-yellow-3 dark:text-accent-yellow' 
                      : 'bg-gray-5 dark:bg-gray-2 border-transparent text-text-sub-light dark:text-text-sub-dark'
                  }`}
                >
                  {a === '50s+' ? '50대 이상' : `${a.replace('s', '대')}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1" />
      </main>

      <div className="mt-8 w-full p-6 md:p-8 bg-white">
        <Button 
          variant="yellow" 
          disabled={!info.height || !info.weight}
          onClick={handleNext}
        >
          완료했어요
        </Button>
      </div>
    </div>
  );
}

export default function BasicInfoPage() {
  return (
    <Suspense fallback={<div className="flex-1 min-h-screen" />}>
      <BasicInfoContent />
    </Suspense>
  );
}
