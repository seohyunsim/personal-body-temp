'use client';

import React, { Suspense, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Header } from '@/components/layout/Header';

function ConsentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const name = searchParams.get('name');
  const [agreements, setAgreements] = useState({
    terms: false,
    privacy: false,
    sensitive: false,
    marketing: false,
  });

  const requiredOk = useMemo(
    () => agreements.terms && agreements.privacy && agreements.sensitive,
    [agreements]
  );

  const allChecked = useMemo(
    () =>
      agreements.terms &&
      agreements.privacy &&
      agreements.sensitive &&
      agreements.marketing,
    [agreements]
  );

  const toggleAll = () => {
    const next = !allChecked;
    setAgreements({
      terms: next,
      privacy: next,
      sensitive: next,
      marketing: next,
    });
  };

  return (
    <div className="flex-1 min-h-screen flex flex-col">
      <Header onBack={() => router.back()} />
      <ProgressBar progress={25} />

      <main className="flex-1 px-6 md:px-10 pt-8 md:pt-10 pb-10 flex flex-col overflow-y-auto no-scrollbar">
        <div className="mb-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <h1 className="ui-title mb-2">
            서비스 이용을 위해<br />
            약관 동의가 필요해요
          </h1>
          <p className="ui-subtitle">
            필수 항목에 동의해야 다음 단계로 진행할 수 있습니다.
          </p>
        </div>

        <div className="space-y-4 md:space-y-5">
          <button
            onClick={toggleAll}
            className={`w-full h-[70px] flex items-center justify-between px-5 rounded-2xl border transition-colors ${
              allChecked
                ? 'border-primary bg-navy-3'
                : 'border-gray-4 bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center ${
                  allChecked
                    ? 'border-primary bg-white'
                    : 'border-gray-4 bg-white'
                }`}
              >
                <span className={`material-icons-round text-[14px] ${allChecked ? 'text-primary' : 'text-transparent'}`}>
                  check_circle
                </span>
              </span>
              <span className="text-[20px] font-semibold text-text-main-light dark:text-text-main-dark">
                전체 동의
              </span>
            </div>
            <span className="text-[20px] text-text-sub-light dark:text-text-sub-dark">
              선택 포함
            </span>
          </button>

          <div className="ui-card-soft p-4 md:p-5 space-y-3 md:space-y-4">
            {[
              { id: 'terms', label: '서비스 이용약관 동의', required: true },
              { id: 'privacy', label: '개인정보 수집 및 이용 동의', required: true },
              { id: 'sensitive', label: '민감정보 처리 동의', required: true },
              { id: 'marketing', label: '마케팅 정보 수신 동의', required: false },
            ].map((item) => {
              const checked = agreements[item.id as keyof typeof agreements];
              return (
                <button
                  key={item.id}
                  onClick={() =>
                    setAgreements((prev) => ({
                      ...prev,
                      [item.id]: !prev[item.id as keyof typeof prev],
                    }))
                  }
                  className="w-full flex items-center justify-between py-2"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center ${
                        checked
                          ? 'border-primary bg-white'
                          : 'border-gray-4 bg-white'
                      }`}
                    >
                      <span className={`material-icons-round text-[14px] ${checked ? 'text-primary' : 'text-transparent'}`}>
                        check_circle
                      </span>
                    </span>
                    <span className="text-lg text-text-main-light dark:text-text-main-dark">
                      {item.label}
                    </span>
                  </div>
                  <span
                    className={`text-[14px] px-3 py-1 rounded-full font-semibold ${
                      item.required
                        ? 'bg-yellow-3 border border-accent-yellow text-primary'
                        : 'bg-yellow-3/60 border border-accent-yellow/40 text-primary/70'
                    }`}
                  >
                    {item.required ? '필수' : '선택'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      <div className="mt-8 w-full p-6 md:p-8 bg-white">
        <Button
          variant="yellow"
          disabled={!requiredOk}
          onClick={() =>
            router.push(
              name
                ? `/onboarding/info?name=${encodeURIComponent(name)}`
                : '/onboarding/info'
            )
          }
        >
          다음
        </Button>
      </div>
    </div>
  );
}

export default function ConsentPage() {
  return (
    <Suspense fallback={<div className="flex-1 min-h-screen" />}>
      <ConsentContent />
    </Suspense>
  );
}
