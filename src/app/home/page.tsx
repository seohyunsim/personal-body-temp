'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  const records = [
    { name: '심서현 고객님', info: '스트레이트, 167cm, 60kg', color: 'bg-navy-3', textColor: 'text-primary', icon: 'straighten' },
    { name: '김산 고객님', info: '내추럴, 167cm, 0kg', color: 'bg-yellow-3', textColor: 'text-primary', icon: 'waves' },
    { name: '김현진 고객님', info: '웨이브, 167cm, 40kg', color: 'bg-gray-5', textColor: 'text-gray-2', icon: 'spa' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-white min-h-screen">
      <header className="px-6 md:px-10 pt-4 md:pt-6 pb-4 md:pb-6 flex justify-between items-center bg-transparent z-10">
        <h1 className="text-2xl font-bold text-text-main-light dark:text-text-main-dark">Personal Body</h1>
        <button className="p-2 rounded-full hover:bg-gray-5 dark:hover:bg-gray-2 transition-colors">
          <span className="material-icons-round text-text-main-light dark:text-text-main-dark">notifications_none</span>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-5 md:px-10 pb-32 md:pb-40 no-scrollbar">
        <div className="mt-4 mb-8 md:mb-10">
          <div className="flex items-center space-x-4 mb-6 animate-in fade-in slide-in-from-left-3 duration-500">
            <div className="w-12 h-12 rounded-full bg-gray-4 dark:bg-gray-2 flex items-center justify-center overflow-hidden">
              <span className="material-icons-round text-gray-3 text-3xl">person</span>
            </div>
            <div>
              <p className="text-text-sub-light dark:text-text-sub-dark text-sm">안녕하세요,</p>
              <h2 className="text-xl font-bold text-text-main-light dark:text-text-main-dark">사용자님</h2>
            </div>
          </div>

          <div
            onClick={() => router.push('/onboarding/name')}
            className="ui-card p-6 md:p-8 relative overflow-hidden group cursor-pointer transition-transform active:scale-[0.98]"
          >
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-text-main-light dark:text-text-main-dark mb-2">내 체형 분석하기</h3>
              <p className="text-text-sub-light dark:text-text-sub-dark text-sm mb-6 max-w-[70%]">
                정확한 분석을 통해<br/>내 몸에 딱 맞는 솔루션을 찾아보세요.
              </p>
              <button className="bg-primary text-white px-5 md:px-6 py-3 md:py-4 rounded-2xl font-semibold text-sm md:text-base shadow-md hover:bg-primary-dark transition-colors flex items-center">
                분석 시작하기
              </button>
            </div>
            <div className="absolute -right-4 -bottom-8 w-32 h-32 bg-primary/10 dark:bg-primary/30 rounded-full blur-2xl z-0"></div>
            <div className="absolute right-4 bottom-4 w-20 h-40 opacity-20 z-0 flex flex-col items-center justify-center text-primary">
              <span className="material-icons-round text-[80px]">accessibility_new</span>
            </div>
          </div>
        </div>

        <div className="mb-6 md:mb-8">
          <div className="flex justify-between items-center mb-3 px-1">
            <h3 className="text-lg font-bold text-text-main-light dark:text-text-main-dark">검사 기록</h3>
            <button className="text-sm text-text-sub-light dark:text-text-sub-dark hover:text-primary transition-colors flex items-center">
              더보기 <span className="material-icons-round text-base ml-0.5">chevron_right</span>
            </button>
          </div>
          <div className="ui-card overflow-hidden">
            {records.map((record, i) => (
              <div 
                key={i}
                className={`p-5 md:p-6 flex items-center justify-between hover:bg-gray-5 dark:hover:bg-gray-2 transition-colors cursor-pointer ${
                  i !== records.length - 1 ? 'border-b border-gray-4 dark:border-gray-2' : ''
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full ${record.color} flex items-center justify-center ${record.textColor}`}>
                    <span className="material-icons-round">{record.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-text-main-light dark:text-text-main-dark text-sm">{record.name}</h4>
                    <p className="text-xs text-text-sub-light dark:text-text-sub-dark mt-0.5">{record.info}</p>
                  </div>
                </div>
                <span className="material-icons-round text-gray-4 dark:text-gray-3">chevron_right</span>
              </div>
            ))}
          </div>
        </div>

        <div className="ui-card-soft p-5 md:p-6 mb-8 md:mb-10 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform">
          <div>
            <h4 className="font-bold text-text-main-light dark:text-text-main-dark mb-1">프리미엄 리포트</h4>
            <p className="text-xs text-text-sub-light dark:text-text-sub-dark">더 상세한 체형 분석 결과를 받아보세요</p>
          </div>
          <div className="w-10 h-10 bg-white dark:bg-gray-2 rounded-full flex items-center justify-center shadow-sm">
            <span className="material-icons-round text-primary dark:text-accent-yellow text-xl">workspace_premium</span>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md md:max-w-[768px] bg-white border-t border-gray-4 dark:border-gray-2 px-6 md:px-10 py-3 md:py-4 pb-8 md:pb-10 flex justify-between items-center z-20">
        {[
          { label: '홈', icon: 'home', active: true },
          { label: '분석', icon: 'insights', active: false },
          { label: '내역', icon: 'receipt_long', active: false },
          { label: '마이', icon: 'person', active: false },
        ].map((item) => (
          <button 
            key={item.label}
            className={`flex flex-col items-center space-y-1 ${
              item.active ? 'text-primary dark:text-accent-yellow' : 'text-gray-3 dark:text-gray-3'
            }`}
          >
            <span className="material-icons-round text-2xl">{item.icon}</span>
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
