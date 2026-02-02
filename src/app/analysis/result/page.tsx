'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Header } from '@/components/layout/Header';
import { ProgressBar } from '@/components/ui/ProgressBar';

export default function AnalysisResultPage() {
  const router = useRouter();

  return (
    <div className="flex-1 min-h-screen flex flex-col bg-white">
      <Header onBack={() => router.back()} />
      <ProgressBar progress={97} />
      
      <main className="flex-1 flex flex-col px-5 md:px-10 pt-4 md:pt-6 pb-0 overflow-y-auto no-scrollbar">
        <div className="mb-6">
          <h1 className="ui-title mb-3">모델링 결과</h1>
          <p className="ui-subtitle">
            체형 분석이 성공적으로 완료되었습니다.<br/>
            상세한 신체 비율 리포트를 확인해보세요.
          </p>
        </div>
        <div className="flex-1 w-[95%] mx-auto bg-[#989898] rounded-3xl relative overflow-hidden shadow-inner flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="relative z-10 w-64 h-96">
              <img 
                src="/3d_modeling.png" 
                alt="3D Body Model" 
                className="w-full h-full object-contain filter mix-blend-screen opacity-90 contrast-[1.1] scale-[1.27]"
              />
              {/* Joint markers */}
              <div className="absolute top-[30%] left-[45%] w-2 h-2 bg-accent-yellow rounded-full shadow-[0_0_8px_rgba(254,229,0,0.8)] animate-pulse"></div>
              <div className="absolute top-[50%] left-[40%] w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_rgba(20,22,64,0.8)]"></div>
              <div className="absolute bottom-[20%] left-[42%] w-2 h-2 bg-yellow-2 rounded-full shadow-[0_0_8px_rgba(254,229,0,0.5)]"></div>
            </div>
            <div className="absolute bottom-6 flex items-center gap-2 px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
              <span className="text-xs text-primary font-medium">드래그하여 회전</span>
            </div>
          </div>
        </div>

        <div className="mt-6 mb-4 px-1 w-[95%] mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-text-sub-light dark:text-text-sub-dark">분석 정확도</span>
            <span className="text-sm font-bold text-primary">98%</span>
          </div>
          <div className="w-full bg-gray-5 dark:bg-gray-2 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full w-[98%] shadow-[0_0_10px_rgba(42,47,107,0.35)]"></div>
          </div>
        </div>
      </main>

      <div className="p-6 pt-2 bg-white border-t border-transparent z-10">
        <div className="flex flex-col gap-3 w-[700px] max-w-full mx-auto">
          <Button 
            variant="yellow" 
            onClick={() => router.push('/analysis/progress')}
          >
            체형 분석하기
          </Button>
          <Button 
            variant="outline" 
            onClick={() => router.push('/onboarding/upload')}
          >
            재촬영 하기
          </Button>
        </div>
      </div>
    </div>
  );
}
