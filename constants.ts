import { GradeDefinition } from '../types';

// Based on the provided image
export const GRADE_TABLE: GradeDefinition[] = [
  { grade: 'O', points: 10, range: '90-100', description: 'Outstanding' },
  { grade: 'A+', points: 9, range: '80-89', description: 'Excellent' },
  { grade: 'A', points: 8, range: '70-79', description: 'Very Good' },
  { grade: 'B+', points: 7, range: '60-69', description: 'Good' },
  { grade: 'B', points: 6, range: '50-59', description: 'Above Average' },
  { grade: 'C', points: 5, range: '40-49', description: 'Average' },
  // Adding F for completeness, though not explicitly in the partial screenshot, usually required for calc
  { grade: 'F', points: 0, range: '< 40', description: 'Fail' },
];

export const DEFAULT_CREDIT = 3;