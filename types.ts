export interface StudentFeatures {
  studyHours: number;
  attendance: number;
  previousScore: number;
  extracurriculars: boolean;
  parentEducation: 'Low' | 'Medium' | 'High';
  internetAccess: boolean;
}

export interface PredictionResult {
  predictedScore: number;
  passStatus: 'Pass' | 'Fail';
  confidence: number;
  featureImportance: Array<{ name: string; impact: number }>;
  explanation: string;
}

export interface ModelMetrics {
  name: string;
  accuracy: number;
  precision: number;
  recall: number;
  rmse: number;
  r2: number;
}