import Link from "next/link";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col bg-primary text-white px-6 md:px-10 pt-16 pb-10 min-h-screen relative overflow-hidden">
      <div className="flex-1 flex flex-col items-center justify-center text-center relative">
        <div className="absolute w-[120px] h-[120px] md:w-[144px] md:h-[144px] flex items-center justify-center z-0 translate-x-[1%] translate-y-[-35%]">
          <img
            src="/personal_body_logo.png"
            alt="Personal Body Logo"
            className="w-full h-full object-contain scale-[4]"
          />
        </div>

        <p className="text-[20px] md:text-[20px] text-white/70 leading-relaxed max-w-[280px] z-10 translate-y-[400%]">
          내 몸을 더 정확하게,<br />
          맞춤형 체형 분석을 시작해보세요.
        </p>
      </div>

      <div className="w-full mt-10">
        <Link href="/onboarding/name" className="block w-full">
          <button className="w-full rounded-xl font-bold transition-all active:scale-[0.98] flex items-center justify-center bg-accent-yellow text-primary shadow-lg shadow-accent-yellow/20 py-4 px-6 text-[18px]">
            분석 시작하기
          </button>
        </Link>
      </div>
    </div>
  );
}
