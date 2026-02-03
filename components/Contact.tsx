import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 text-center">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Questio와 함께 교육의 미래를 그리세요</h2>
        <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed">
          AI 솔루션 도입 문의 및 투자 제휴는 아래 공식 채널을 통해 전달 부탁드립니다.<br className="hidden md:block" />
          보내주신 내용은 대표이사가 직접 검토 후 24시간 이내에 회신 드립니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 text-left">
        <div className="p-10 bg-slate-800 rounded-3xl border border-slate-700 flex flex-col justify-between h-full group hover:border-blue-500/50 transition-all">
          <div>
            <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-xl flex items-center justify-center text-2xl mb-6">📧</div>
            <h4 className="font-bold text-2xl mb-4">Official Contact</h4>
            <p className="text-blue-400 text-2xl font-bold break-all underline underline-offset-8 decoration-2">woner@questio.co.kr</p>
          </div>
          <div className="mt-12 space-y-4">
            <p className="text-slate-400 text-sm">운영시간: 평일 10:00 - 18:00</p>
            <p className="text-slate-400 text-sm">신뢰받는 AI 파트너, Questio AI Labs</p>
          </div>
        </div>
        
        <div className="lg:col-span-2 p-10 bg-white rounded-3xl text-slate-900 shadow-2xl">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="md:col-span-1">
              <label className="block text-sm font-bold text-slate-500 mb-2 uppercase tracking-wide">Name / Institution</label>
              <input type="text" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="성함 또는 기관명" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-bold text-slate-500 mb-2 uppercase tracking-wide">Contact Number</label>
              <input type="tel" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="010-0000-0000" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-slate-500 mb-2 uppercase tracking-wide">Inquiry Message</label>
              <textarea className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-32 transition-all" placeholder="도입 규모 및 궁금하신 내용을 적어주세요."></textarea>
            </div>
            <div className="md:col-span-2">
              <button className="w-full py-5 bg-blue-600 text-white font-black text-lg rounded-2xl hover:bg-blue-700 shadow-xl transition-all transform active:scale-95">
                문의하기 (SEND MESSAGE)
              </button>
            </div>
          </form>
        </div>
      </div>
      
      <div className="pt-10 border-t border-slate-800 flex flex-wrap justify-center gap-10 opacity-40">
        <span className="font-bold text-2xl italic tracking-tighter">Opal Logic Engine</span>
        <span className="font-bold text-2xl italic tracking-tighter">Powered by Google Gemini</span>
        <span className="font-bold text-2xl italic tracking-tighter">Questio AI Labs</span>
      </div>
    </div>
  );
};

export default Contact;