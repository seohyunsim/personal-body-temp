'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Header } from '@/components/layout/Header';

export default function NameEntryPage() {
  const [name, setName] = useState('');
  const router = useRouter();

  const handleNext = () => {
    if (name.trim()) {
      // 실제 구현에서는 전역 상태 관리나 URL 파라미터로 넘길 수 있습니다.
      router.push(`/onboarding/consent?name=${encodeURIComponent(name)}`);
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      <Header onBack={() => router.back()} />
      <ProgressBar progress={13} />
      <main className="flex-1 px-6 md:px-10 pt-10 md:pt-12 flex flex-col">
        <h1 className="ui-title mb-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
          검사를 진행할<br/>
          고객님의 성함을 입력해 주세요
        </h1>

        <Input 
          label="이름"
          placeholder="홍길동"
          value={name}
          onChange={(e) => setName(e.target.value)}
          helperText="실명을 입력해주시면 더 정확한 분석이 가능해요."
          autoFocus
        />

        <div className="flex-1" />

        <div className="pb-8">
          <Button 
            variant="yellow" 
            disabled={!name.trim()}
            onClick={handleNext}
          >
            다음
          </Button>
        </div>
      </main>
    </div>
  );
}
