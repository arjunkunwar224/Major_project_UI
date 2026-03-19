export type Disease = 'Epilepsy' | 'Alzheimer\'s' | 'Brain stroke' | 'Brain tumor' | null;
export type FusionType = 'late' | 'mid';

export interface NeurologicalCondition {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  prevalence: string;
  earlyDetectionBenefits: string[];
  color: string;
}

export interface AnalysisData {
  mri: File | null;
  eeg: File | null;
  eegText: string;
  clinicalNotes: string;
}

export interface PredictionResult {
  condition: string;
  confidence: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  recommendations: string[];
}

export interface FusionResults {
  lateFusion: PredictionResult[];
  midFusion: PredictionResult[];
}

export interface ModalityStatus {
  mri: boolean;
  eeg: boolean;
  clinicalNotes: boolean;
}