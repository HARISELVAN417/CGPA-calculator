import React from 'react';
import { GRADE_TABLE } from '../constants';

const GradeReference: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
        <h3 className="font-semibold text-slate-800 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-600"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="M8 15h8"/></svg>
          Grade Reference
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-3 font-medium">Marks Range</th>
              <th className="px-6 py-3 font-medium">Grade</th>
              <th className="px-6 py-3 font-medium text-right">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {GRADE_TABLE.map((item) => (
              <tr key={item.grade} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-3 font-medium text-slate-600">{item.range}</td>
                <td className="px-6 py-3">
                  <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-xs ${
                    item.grade === 'F' ? 'bg-red-100 text-red-700' : 
                    item.grade === 'O' ? 'bg-emerald-100 text-emerald-700' : 'bg-brand-50 text-brand-700'
                  }`}>
                    {item.grade}
                  </span>
                </td>
                <td className="px-6 py-3 text-right font-bold text-slate-700">{item.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GradeReference;