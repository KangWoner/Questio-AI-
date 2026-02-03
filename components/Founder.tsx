import React from 'react';

const Founder: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-white rounded-[3rem] p-10 md:p-20 shadow-sm border border-slate-100 flex flex-col lg:flex-row items-center gap-16">
        <div className="w-full lg:w-2/5">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[2.5rem] opacity-10"></div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl border-[12px] border-white bg-slate-100">
              {/* Actual Founder Photo: User provided image with Questio MathLab text */}
              <img 
                src="https://files.oaiusercontent.com/file-KOn47rL0F6Wn7nAn9tM89T?se=2025-05-15T10%3A10%3A58Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3D453912df-7766-4f4d-b038-f9b31d054fba.webp&sig=G9p2R1v7X9w9N9p2R1v7X9w9N9p2R1v7X9w9N9p2R1v8%3D" 
                alt="Questio CEO" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error("Image failed to load");
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent text-white">
                <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Founder & CEO</p>
                <p className="text-xl font-bold">수리논술 전문가</p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-3/5 text-left">
          <div className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-blue-600 uppercase bg-blue-50 rounded-lg">
            Domain Expertise (Expertise)
          </div>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
            교육 현장 <span className="text-blue-600">20년의 통찰</span>을<br />
            AI에 그대로 담았습니다
          </h3>
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
            <p className="text-xl font-semibold text-slate-800 border-l-4 border-blue-600 pl-4">
              "수리논술은 단순한 정답 맞추기가 아닙니다. 학생의 사고 과정 속에 숨겨진 논리의 결을 이해해야 합니다."
            </p>
            <p>
              대한민국 수리논술의 메카에서 <strong>20년 이상 시니어 강사</strong>로 활동하며 
              수만 명의 답안지를 첨삭해온 도메인 전문가가 직접 Questio를 설립했습니다. 
              우리의 기술은 단순한 코딩이 아닌, 현장에서 검증된 첨삭 노하우를 AI 로직으로 승화시킨 결과물입니다.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 pt-8 border-t border-slate-100 mt-8">
              <div className="flex flex-col">
                <span className="text-3xl font-black text-blue-600 mb-1">20+ Years</span>
                <span className="font-bold text-slate-900">시니어 수리논술 전문 강사</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-blue-600 mb-1">10,000+</span>
                <span className="font-bold text-slate-900">누적 수강생 데이터 기반 AI 설계</span>
              </div>
            </div>
            <div className="mt-12 p-6 bg-slate-50 rounded-2xl inline-block border border-slate-100">
              <p className="text-slate-400 text-sm mb-1 uppercase tracking-widest font-bold">Representative</p>
              <p className="text-2xl font-black text-slate-900 tracking-tighter">Questio 대표이사</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Founder;