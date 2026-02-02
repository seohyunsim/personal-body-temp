'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Header } from '@/components/layout/Header';

export default function AnalysisFinalPage() {
  const router = useRouter();

  const celebrities = [
    { name: '에스파 닝닝', image: '/ning.jpg' },
    { name: '레드벨벳 조이', image: '/joy.jpg' },
    { name: '뉴진스 하니', image: '/hannie.jpg' },
  ];

  const circumference = [
    { label: '가슴', value: '98', unit: 'cm', tone: 'standard' },
    { label: '허리', value: '76', unit: 'cm', tone: 'target' },
    { label: '골반', value: '102', unit: 'cm', tone: 'standard' },
  ];

  const ratios = [
    {
      title: '상체 : 하체',
      left: 46,
      right: 54,
      leftLabel: '상체',
      rightLabel: '하체',
      summary: '하체 비율이 약간 높은 편',
    },
    {
      title: '가슴 · 허리 · 골반 둘레 비 (곡선)',
      left: 98,
      middle: 74,
      right: 102,
      unit: 'cm',
      leftLabel: '가슴',
      middleLabel: '허리',
      rightLabel: '골반',
      summary: '허리 대비 골반 비율이 큰 편',
    },
    {
      title: '어깨 : 골반',
      left: 44,
      right: 56,
      leftLabel: '어깨',
      rightLabel: '골반',
      summary: '골반이 어깨보다 넓은 편',
    },
  ];

  return (
    <div className="flex-1 flex flex-col bg-white">
      <Header onBack={() => router.back()} />

      <main className="flex-1 flex flex-col px-5 md:px-10 pt-4 md:pt-6 pb-24 md:pb-28 overflow-y-auto no-scrollbar">
        <div className="mb-10">
          <h1 className="ui-title mb-3">최종 분석 결과</h1>
          <p className="ui-subtitle">
            체형 분석이 완료되었습니다. 결과를 바탕으로 맞춤 솔루션을 확인해보세요.
          </p>
        </div>

        <section className="mb-6">
          <div className="w-full border-2 border-dashed border-accent-yellow bg-yellow-3/50 rounded-2xl p-6 text-center">
            <div className="bg-white rounded-2xl p-6">
              <h2 className="text-[20px] font-semibold text-text-main-light">
                스트레이트 · 삼각형 체형
              </h2>
              <p className="mt-2 text-[16px] text-text-sub-light">
                상체는 정돈된 라인, 하체는 볼륨감이 돋보이는 체형
              </p>
            </div>
          </div>
        </section>

        <section className="ui-card p-6 md:p-8 mb-6">
          <h2 className="text-[20px] font-semibold text-text-main-light mb-4">
            신체 비율 분석
          </h2>
          <div className="space-y-4">
            {ratios.map((ratio) => (
              <div key={ratio.title} className="ui-card-soft p-4">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="text-[18px] font-semibold text-text-main-light">{ratio.title}</p>
                    <p className="text-[16px] text-text-sub-light mt-1">{ratio.summary}</p>
                  </div>
                  {'middle' in ratio ? (
                    <span className="text-[16px] text-text-sub-light text-right">
                      {ratio.left}{ratio.unit} · {ratio.middle}{ratio.unit} · {ratio.right}{ratio.unit}
                    </span>
                  ) : (
                    <span className="text-[16px] text-text-sub-light">
                      {ratio.left} : {ratio.right}
                    </span>
                  )}
                </div>

                {'middle' in ratio ? (
                  <div className="flex items-center justify-between text-[14px] text-text-sub-light mb-2">
                    <span>{ratio.leftLabel}</span>
                    <span>{ratio.middleLabel}</span>
                    <span>{ratio.rightLabel}</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-[14px] text-text-sub-light mb-2">
                    <span>{ratio.leftLabel}</span>
                    <span>{ratio.rightLabel}</span>
                  </div>
                )}

                {'middle' in ratio ? (
                  <div className="w-full h-3 bg-gray-5 rounded-full overflow-hidden flex">
                    <div className="h-3 bg-primary" style={{ width: '40%' }} />
                    <div className="h-3 bg-yellow-2" style={{ width: '20%' }} />
                    <div className="h-3 bg-primary/60" style={{ width: '40%' }} />
                  </div>
                ) : (
                  <div className="w-full bg-gray-5 rounded-full h-3 overflow-hidden flex">
                    <div className="h-3 bg-primary" style={{ width: `${ratio.left}%` }} />
                    <div className="h-3 bg-yellow-2" style={{ width: `${ratio.right}%` }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="ui-card p-6 md:p-8">
          <h2 className="text-[20px] font-semibold text-text-main-light mb-4">
            주요 둘레 수치
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {circumference.map((item) => (
              <div key={item.label} className="ui-card-soft p-4 flex flex-col items-center justify-center text-center">
                <p className="text-[16px] text-text-sub-light">{item.label}</p>
                <div className="mt-2">
                  <span className="text-[22px] font-semibold text-text-main-light">
                    {item.value}
                  </span>
                  <span className="text-[14px] text-text-sub-light ml-1">{item.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="ui-card p-6 md:p-8 mt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[20px] font-semibold text-text-main-light">
              나와 비슷한 체형
            </h2>
            <span className="text-[16px] text-text-sub-light">3명</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {celebrities.map((c) => (
              <div key={c.name} className="flex flex-col items-center gap-2">
                <div className="ui-card-soft w-full aspect-[3/4] rounded-2xl border-2 overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[14px] font-semibold text-text-main-light">
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="w-full p-6 md:p-8 bg-white pt-6 md:pt-8">
        <div className="flex flex-col gap-3 w-full">
          <Button variant="yellow" onClick={() => router.push('/home')}>
            홈으로
          </Button>
          <Button variant="outline" onClick={() => router.push('/analysis/result')}>
            3D 결과 다시보기
          </Button>
        </div>
      </div>
    </div>
  );
}
