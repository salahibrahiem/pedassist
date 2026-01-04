
export interface PatientData {
  age: string;
  sex: 'Male' | 'Female' | 'Other';
  weight: string;
  height: string;
  medicalHistory: string;
  currentSymptoms: string;
  vitals: {
    temp: string;
    hr: string;
    rr: string;
    bp: string;
    spo2: string;
  };
}

export type MessageRole = 'user' | 'model';

export interface ChatMessage {
  role: MessageRole;
  text: string;
}

export interface AnalysisResult {
  reasoning: string;
  imagePreview?: string;
}
