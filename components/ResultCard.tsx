import React from 'react';
import { CalculationResult } from '../CGPA-calculator/types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface ResultCardProps {
  result: CalculationResult;
}

const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const percentage = (result.cgpa / 10) * 100;
  
  // Data for the gauge chart (using Cumulative CGPA as main metric)
  const data = [
    { name: 'Achieved', value: result.cgpa },
    { name: 'Remaining', value: 10 - result.cgpa },
  ];
  
  const COLORS = ['#0ea5e9', '#e2e8f0'];

  let message = "Keep pushing!";
  let subMessage = "Add courses to see your result.";
  
  // Logic for feedback messages
  if (result.cumulativeCredits > 0) {
    if (result.cgpa >= 9) {
      message = "Outstanding!";
      subMessage = "You're performing at the top level.";
    } else if (result.cgpa >= 8) {
      message = "Excellent Work!";
      subMessage = "Keep up the great momentum.";
    } else if (result.cgpa >= 7) {
      message = "Good Job!";
      subMessage = "Solid performance.";
    } else if (result.cgpa >= 5) {
        message = "You passed.";
        subMessage = "But there is room for improvement.";
    } else {
        message = "Needs Improvement";
        subMessage = "Don't give up, focus on the next courses.";
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden sticky top-6">
      <div className="bg-brand-600 p-6 text-white text-center">
        <h2 className="text-xl font-bold opacity-90">
            {result.hasPreviousData ? 'Cumulative CGPA' : 'Calculated CGPA'}
        </h2>
        <div className="mt-2 text-5xl font-extrabold tracking-tight">
          {isNaN(result.cgpa) ? '0.00' : result.cgpa.toFixed(2)}
          <span className="text-lg font-medium opacity-60 ml-1">/ 10</span>
        </div>
      </div>
      
      <div className="p-6">
        
        {/* Main Stats Row */}
        <div className="flex justify-between items-center text-sm text-slate-500 mb-6 bg-slate-50 p-3 rounded-lg border border-slate-100">
          <div className="flex flex-col items-center flex-1 border-r border-slate-200">
            <span className="uppercase text-[10px] font-bold tracking-wider">Total Credits</span>
            <span className="text-lg font-bold text-slate-800">{result.cumulativeCredits}</span>
          </div>
          <div className="flex flex-col items-center flex-1">
            <span className="uppercase text-[10px] font-bold tracking-wider">Total Points</span>
            <span className="text-lg font-bold text-slate-800">{result.cumulativePoints.toFixed(1)}</span>
          </div>
        </div>

        {/* Previous Data Context (if exists) */}
        {result.hasPreviousData && (
             <div className="mb-6 border-b border-slate-100 pb-4">
                 <div className="flex justify-between items-center mb-2">
                     <span className="text-sm font-semibold text-slate-700">Current Semester (SGPA)</span>
                     <span className="text-lg font-bold text-brand-600">{result.sgpa.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between items-center text-xs text-slate-500">
                     <span>Semester Credits: {result.currentCredits}</span>
                     <span>Points: {result.currentPoints}</span>
                 </div>
             </div>
        )}

        <div className="h-48 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                data={data}
                cx="50%"
                cy="70%"
                startAngle={180}
                endAngle={0}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={0}
                dataKey="value"
                stroke="none"
                >
                {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
                </Pie>
                <Tooltip />
            </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pt-16 flex-col pointer-events-none">
                 <span className="text-2xl font-bold text-slate-700">{Math.round(percentage)}%</span>
            </div>
        </div>

        <div className="text-center mt-2">
            <h3 className="text-lg font-bold text-slate-800">{message}</h3>
            <p className="text-slate-500 text-sm">{subMessage}</p>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;