import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[85vh] flex items-center justify-center hero-gradient overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-300 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-indigo-300 rounded-full blur-[120px]"></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="inline-flex items-center px-4 py-2 mb-8 text-sm font-bold tracking-tight text-blue-700 bg-blue-100/50 border border-blue-200 rounded-full">
          <span className="flex w-2 h-2 mr-2 bg-blue-600 rounded-full animate-pulse"></span>
          AI-Powered Logic Analysis Engine: Opal
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8 leading-[1.15]">
          수리논술의 정답을 넘어<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">논리의 틈을 찾아냅니다</span>
        </h1>
        <div className="max-w-4xl mx-auto mb-12">
            <p className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                "AI 기반의 수리논술 자동 채점 및 피드백 솔루션, Questio"
            </p>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              20년 경력의 도메인 전문가와 Gemini 1.5 Pro 기반 'Opal' 엔진이 결합하여<br className="hidden md:block" /> 
              학생의 사고 과정을 정밀하게 분석하고 개인화된 성장을 이끌어냅니다.
            </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <button className="w-full sm:w-auto px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 shadow-2xl transition-all transform hover:-translate-y-1">
            솔루션 소개서 다운로드
          </button>
          <button className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-gray-50 shadow-sm transition-all">
            데모 영상 보기
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;