import React, { useState, useEffect, useCallback } from 'react';
import { Course, CalculationResult, GradeDefinition } from '../types';
import { GRADE_TABLE, DEFAULT_CREDIT } from '../constants';
import ResultCard from './ResultCard';
import GradeReference from './GradeReference';
import { Plus, Trash2, BookOpen, Calculator as CalcIcon, History } from 'lucide-react';

const Calculator: React.FC = () => {
  // Initialize with 4 empty courses for convenience
  const [courses, setCourses] = useState<Course[]>([
    { id: '1', name: '', credit: DEFAULT_CREDIT, grade: 'O' },
    { id: '2', name: '', credit: DEFAULT_CREDIT, grade: 'A+' },
    { id: '3', name: '', credit: DEFAULT_CREDIT, grade: 'A' },
    { id: '4', name: '', credit: 3, grade: 'B+' }, 
  ]);

  const [prevData, setPrevData] = useState({
    cgpa: '',
    credits: ''
  });

  const [result, setResult] = useState<CalculationResult>({
    currentCredits: 0,
    currentPoints: 0,
    sgpa: 0,
    previousCredits: 0,
    previousPoints: 0,
    previousCgpa: 0,
    cumulativeCredits: 0,
    cumulativePoints: 0,
    cgpa: 0,
    hasPreviousData: false,
  });

  const calculateCGPA = useCallback(() => {
    // 1. Calculate Current Semester
    let currentCredits = 0;
    let currentWeightedPoints = 0;

    courses.forEach(course => {
      const gradeInfo = GRADE_TABLE.find(g => g.grade === course.grade);
      const points = gradeInfo ? gradeInfo.points : 0;
      
      if (course.credit > 0) {
        currentWeightedPoints += points * course.credit;
        currentCredits += course.credit;
      }
    });

    const sgpa = currentCredits > 0 ? currentWeightedPoints / currentCredits : 0;

    // 2. Parse Previous Data
    const prevCgpa = parseFloat(prevData.cgpa) || 0;
    const prevCredits = parseFloat(prevData.credits) || 0;
    const hasPreviousData = prevCredits > 0 || (prevData.cgpa !== '' && prevData.cgpa !== '0');
    
    // Formula for previous points: Previous CGPA * Previous Credits
    const prevPoints = prevCgpa * prevCredits;

    // 3. Calculate Cumulative
    const cumulativePoints = prevPoints + currentWeightedPoints;
    const cumulativeCredits = prevCredits + currentCredits;
    const cgpa = cumulativeCredits > 0 ? cumulativePoints / cumulativeCredits : 0;

    setResult({
      currentCredits,
      currentPoints: currentWeightedPoints,
      sgpa,
      previousCredits: prevCredits,
      previousPoints: prevPoints,
      previousCgpa: prevCgpa,
      cumulativeCredits,
      cumulativePoints: cumulativePoints,
      cgpa,
      hasPreviousData
    });
  }, [courses, prevData]);

  // Recalculate whenever inputs change
  useEffect(() => {
    calculateCGPA();
  }, [calculateCGPA]);

  const addCourse = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setCourses([...courses, { id: newId, name: '', credit: DEFAULT_CREDIT, grade: 'A' }]);
  };

  const removeCourse = (id: string) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  const updateCourse = (id: string, field: keyof Course, value: string | number) => {
    setCourses(prev => prev.map(c => {
      if (c.id === id) {
        return { ...c, [field]: value };
      }
      return c;
    }));
  };

  const updatePrevData = (field: 'cgpa' | 'credits', value: string) => {
    setPrevData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Input Form */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Previous Semester Section */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <History className="w-5 h-5 text-brand-600" />
                    Previous Academic History
                </h2>
                <span className="text-xs font-medium bg-slate-100 text-slate-500 px-2 py-1 rounded">Optional</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Previous CGPA</label>
                    <input 
                        type="number" 
                        step="0.01"
                        min="0"
                        max="10"
                        placeholder="e.g. 8.5"
                        value={prevData.cgpa}
                        onChange={(e) => updatePrevData('cgpa', e.target.value)}
                        className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block p-2.5"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Previous Total Credits</label>
                    <input 
                        type="number" 
                        min="0"
                        placeholder="e.g. 60"
                        value={prevData.credits}
                        onChange={(e) => updatePrevData('credits', e.target.value)}
                        className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block p-2.5"
                    />
                </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">
                Enter your previous cumulative data to calculate your new overall CGPA. Leave blank to calculate for current semester only.
            </p>
          </div>

          {/* Current Semester Section */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-brand-600" />
                    Current Semester Courses
                </h2>
                <span className="hidden sm:inline-block text-xs font-medium bg-slate-100 text-slate-500 px-2 py-1 rounded">
                    Formula: Σ(Grade × Credit) / Σ(Credit)
                </span>
            </div>

            {/* Header Row */}
            <div className="hidden sm:grid grid-cols-12 gap-4 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wide px-2">
              <div className="col-span-5">Course Name (Optional)</div>
              <div className="col-span-2 text-center">Credit</div>
              <div className="col-span-4">Grade / Marks</div>
              <div className="col-span-1 text-center">Action</div>
            </div>

            <div className="space-y-3">
              {courses.map((course, index) => (
                <div 
                  key={course.id} 
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-slate-50 p-4 sm:p-2 rounded-lg sm:bg-transparent sm:hover:bg-slate-50 transition-colors border sm:border-0 border-slate-100"
                >
                  {/* Mobile Label */}
                  <div className="sm:hidden text-xs font-bold text-slate-400 uppercase mb-1">Course Name</div>
                  <div className="col-span-5">
                    <input
                      type="text"
                      placeholder={`Course #${index + 1}`}
                      value={course.name}
                      onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                      className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block p-2.5 transition-all"
                    />
                  </div>

                  <div className="sm:hidden text-xs font-bold text-slate-400 uppercase mb-1 mt-2">Credits</div>
                  <div className="col-span-2">
                    <input
                      type="number"
                      min="0"
                      max="20"
                      value={course.credit}
                      onChange={(e) => updateCourse(course.id, 'credit', Number(e.target.value))}
                      className="w-full text-center bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block p-2.5"
                    />
                  </div>

                  <div className="sm:hidden text-xs font-bold text-slate-400 uppercase mb-1 mt-2">Grade</div>
                  <div className="col-span-4">
                    <select
                      value={course.grade}
                      onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                      className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block p-2.5"
                    >
                      {GRADE_TABLE.map((g) => (
                        <option key={g.grade} value={g.grade}>
                          {g.grade} ({g.range}) — {g.points} pts
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-1 flex justify-center mt-2 sm:mt-0">
                    <button
                      onClick={() => removeCourse(course.id)}
                      className="text-slate-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors"
                      title="Remove Course"
                      disabled={courses.length <= 1}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={addCourse}
              className="mt-6 w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 font-medium hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50 transition-all"
            >
              <Plus className="w-5 h-5" />
              Add Another Course
            </button>
          </div>

          {/* Mobile Only - Result Card shows below input on mobile */}
          <div className="lg:hidden">
            <ResultCard result={result} />
          </div>

          <GradeReference />
        </div>

        {/* Right Column: Sticky Result Card */}
        <div className="hidden lg:block lg:col-span-4">
           <ResultCard result={result} />
           
           <div className="mt-6 bg-blue-50 border border-blue-100 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 text-sm mb-2 flex items-center gap-2">
                    <CalcIcon className="w-4 h-4" />
                    Calculation Breakdown
                </h4>
                <div className="text-xs text-blue-800 space-y-2">
                    <p>
                        <strong>Semester GPA (SGPA):</strong> Weighted average of current semester grades.
                    </p>
                    <p>
                        <strong>Cumulative GPA (CGPA):</strong> 
                        <br/>
                        (Previous Points + Current Semester Points) / (Previous Credits + Current Semester Credits)
                    </p>
                </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;