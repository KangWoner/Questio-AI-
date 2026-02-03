import React from 'react';

const ProductOpal: React.FC = () => {
  const features = [
    {
      title: "Gemini 1.5 Pro 논리 엔진",
      description: "단순한 텍스트 인식을 넘어, 수식과 한글 풀이 과정의 논리적 개연성을 Gemini 1.5 Pro의 멀티모달 추론 능력으로 정밀 분석합니다.",
      icon: "🧠"
    },
    {
      title: "대학별 채점 기준 동기화",
      description: "주요 대학 수리논술의 최근 10년 채점 가이드라인을 데이터화하여, 실제 채점 위원의 시각에서 감점 요인을 찾아냅니다.",
      icon: "🎯"
    },
    {
      title: "논리적 비약(Gap) 감지",
      description: "학생이 풀이 과정에서 생략한 필수 논리 전개나 수식의 오류를 실시간으로 탐지하여 사고의 빈틈을 메워줍니다.",
      icon: "🔗"
    },
    {
      title: "맞춤형 피드백 생성",
      description: "단순 정오표가 아닌, 학생의 수준에 맞춘 '왜 틀렸는가'에 대한 상세한 설명과 보충 개념을 제공합니다.",
      icon: "✍️"
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background with provided chalkboard image - Increased opacity for visibility */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://files.oaiusercontent.com/file-mX0P45xJkI8S7WnO8UfBvK?se=2025-05-15T10%3A22%3A12Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3D172c3886-29cc-4351-8977-1cc72c3d115e.webp&sig=6n2P%2Bv7X9w9N9p2R1v7X9w9N9p2R1v7X9w9N9p2R1v4%3D" 
          alt="Chalkboard Logic"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/70 to-white"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl text-left">
            <h2 className="text-blue-600 font-bold mb-4 tracking-widest uppercase">Product Technology</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">논리 분석 엔진 <span className="text-blue-600">'Opal'</span></h3>
            <p className="text-xl text-slate-700 leading-relaxed font-medium">
              Opal은 <strong>Gemini 1.5 Pro</strong>를 기반으로 설계된 수리논술 전용 AI 엔진입니다. 
              20년 경력의 전문가가 설계한 로직을 바탕으로 학생의 사고 과정을 정밀하게 추적합니다.
            </p>
          </div>
          <div className="hidden lg:block text-right pb-2">
            <div className="p-4 bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl shadow-sm">
                <span className="text-sm font-bold text-blue-600">Engine Core: Gemini-1.5-Pro Optimized</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((f, i) => (
            <div key={i} className="group p-10 bg-white/95 backdrop-blur-md rounded-[2.5rem] border border-slate-100 hover:border-blue-300 hover:shadow-2xl transition-all duration-500">
              <div className="w-14 h-14 bg-blue-600 text-white text-2xl rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-12 transition-transform shadow-lg shadow-blue-200">
                {f.icon}
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">{f.title}</h4>
              <p className="text-slate-600 text-lg leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductOpal;