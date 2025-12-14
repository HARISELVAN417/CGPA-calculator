export interface GradeDefinition {
  grade: string;
  points: number;
  range: string; // e.g., "90-100"
  description?: string;
}

export interface Course {
  id: string;
  name: string;
  credit: number;
  grade: string; // Corresponds to GradeDefinition.grade
}

export interface CalculationResult {
  // Current Semester stats
  currentCredits: number;
  currentPoints: number;
  sgpa: number;

  // Previous Semester stats
  previousCredits: number;
  previousPoints: number;
  previousCgpa: number;

  // Cumulative stats
  cumulativeCredits: number;
  cumulativePoints: number;
  cgpa: number; // This is the final Cumulative CGPA

  hasPreviousData: boolean;
}