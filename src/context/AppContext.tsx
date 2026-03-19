import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AnalysisData, FusionResults, ModalityStatus, Disease, FusionType } from '../types';

interface AppContextType {
  selectedDisease: Disease;
  setSelectedDisease: (disease: Disease) => void;
  fusionType: FusionType;
  setFusionType: (type: FusionType) => void;
  analysisData: AnalysisData;
  setAnalysisData: (data: AnalysisData) => void;
  fusionResults: FusionResults | null;
  setFusionResults: (results: FusionResults | null) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (analyzing: boolean) => void;
  modalityStatus: ModalityStatus;
  setModalityStatus: (status: ModalityStatus) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [selectedDisease, setSelectedDisease] = useState<Disease>('Alzheimer\'s');
  const [fusionType, setFusionType] = useState<FusionType>('late');

  const [analysisData, setAnalysisData] = useState<AnalysisData>({
    mri: null,
    eeg: null,
    eegText: '',
    clinicalNotes: ''
  });
  
  const [fusionResults, setFusionResults] = useState<FusionResults | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [modalityStatus, setModalityStatus] = useState<ModalityStatus>({
    mri: false,
    eeg: false,
    clinicalNotes: false
  });
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <AppContext.Provider value={{
      selectedDisease,
      setSelectedDisease,
      fusionType,
      setFusionType,
      analysisData,
      setAnalysisData,
      fusionResults,
      setFusionResults,
      isAnalyzing,
      setIsAnalyzing,
      modalityStatus,
      setModalityStatus,
      currentStep,
      setCurrentStep
    }}>
      {children}
    </AppContext.Provider>
  );
};