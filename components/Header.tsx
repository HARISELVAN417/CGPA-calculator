import React from 'react';
import { GraduationCap } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <div className="bg-brand-600 p-2 rounded-lg text-white shadow-md shadow-brand-500/20">
                <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">CGPA<span className="text-brand-600">Master</span></h1>
              <p className="text-xs text-slate-500 font-medium">Academic Performance Calculator</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium border border-slate-200">
                v1.0.0
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;