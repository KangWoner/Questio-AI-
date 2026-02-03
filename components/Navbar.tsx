
import React from 'react';

const Navbar: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 w-full glass-morphism shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">Q</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-blue-900">Questio</span>
          </div>
          <div className="hidden md:flex space-x-8 font-medium text-slate-600">
            <button onClick={() => scrollTo('product')} className="hover:text-blue-600 transition-colors">서비스 소개</button>
            <button onClick={() => scrollTo('founder')} className="hover:text-blue-600 transition-colors">대표 프로필</button>
            <button onClick={() => scrollTo('contact')} className="hover:text-blue-600 transition-colors">문의하기</button>
          </div>
          <div>
            <button onClick={() => scrollTo('contact')} className="bg-blue-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-md">
              데모 신청
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
