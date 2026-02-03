import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 py-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">Q</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">Questio</span>
            </div>
            <p className="text-slate-500 text-sm max-w-sm">
              AI 기반 수리논술 자동 채점 및 피드백 솔루션. 교육과 기술의 융합을 통해 더 나은 학습 환경을 만듭니다.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h5 className="font-bold text-slate-900 mb-4">Company</h5>
              <ul className="text-slate-500 text-sm space-y-2">
                <li><a href="#" className="hover:text-blue-600">소개</a></li>
                <li><a href="#" className="hover:text-blue-600">미션</a></li>
                <li><a href="#" className="hover:text-blue-600">대표 이력</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-slate-900 mb-4">Product</h5>
              <ul className="text-slate-500 text-sm space-y-2">
                <li><a href="#" className="hover:text-blue-600">Opal 엔진 사양</a></li>
                <li><a href="#" className="hover:text-blue-600">도입 안내</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-slate-900 mb-4">Support</h5>
              <p className="text-slate-500 text-sm">woner@questio.co.kr</p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs">
            © 2024 Questio Inc. All rights reserved. | Contact: woner@questio.co.kr
          </p>
          <div className="flex gap-4">
            <span className="text-slate-400 text-xs hover:text-blue-600 cursor-pointer transition-colors">LinkedIn</span>
            <span className="text-slate-400 text-xs hover:text-blue-600 cursor-pointer transition-colors">Research Blog</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;