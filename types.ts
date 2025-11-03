export interface PatientData {
  age: number;
  gender: 'Male' | 'Female' | '';
  bmi: number;
  alt: number;
  ast: number;
  bilirubin: number;
  tumorSize: number;
  numTumors: number;
}

export interface FeatureImportance {
  name: string;
  value: number;
  influence: 'positive' | 'negative';
}

export interface PredictionResult {
  probability: number;
  features: FeatureImportance[];
  analysis: string;
}