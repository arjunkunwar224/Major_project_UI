import React, { useState } from 'react';
import { Upload, Brain, Activity, FileText, CheckCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Disease } from '../types';

const ModalityInputs: React.FC = () => {
  const { 
    analysisData, 
    setAnalysisData, 
    modalityStatus, 
    setModalityStatus, 
    setCurrentStep, 
    setIsAnalyzing,
    selectedDisease,
    setSelectedDisease,
    fusionType,
    setFusionType
  } = useAppContext();

  const [eegInputMode, setEegInputMode] = useState<'file' | 'text'>('file');
  const [clinicalNotesMode, setClinicalNotesMode] = useState<'file' | 'text'>('file');

  const handleFileUpload = (modality: 'mri' | 'eeg' | 'clinicalNotes', file: File) => {
    if (modality === 'clinicalNotes') {
        // Just storing file name or handling differently for clinicalNotes
        setAnalysisData({
          ...analysisData,
          clinicalNotes: `File attached: ${file.name}`
        });
        setModalityStatus({
          ...modalityStatus,
          clinicalNotes: true
        });
        return;
    }

    setAnalysisData({
      ...analysisData,
      [modality]: file
    });
    setModalityStatus({
      ...modalityStatus,
      [modality]: true
    });
  };

  const handleEegTextChange = (text: string) => {
    setAnalysisData({
      ...analysisData,
      eegText: text
    });
    setModalityStatus({
      ...modalityStatus,
      eeg: text.trim().length > 5
    });
  };

  const handleClinicalNotesChange = (notes: string) => {
    setAnalysisData({
      ...analysisData,
      clinicalNotes: notes
    });
    setModalityStatus({
      ...modalityStatus,
      clinicalNotes: notes.trim().length > 5
    });
  };

  const startAnalysis = () => {
    setIsAnalyzing(true);
    setCurrentStep(1);
  };

  const canStartAnalysis = selectedDisease === 'Epilepsy'
    ? modalityStatus.eeg && modalityStatus.clinicalNotes
    : modalityStatus.mri && modalityStatus.clinicalNotes;

  const diseases: Disease[] = ['Epilepsy', "Alzheimer's", 'Brain stroke', 'Brain tumor'];

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <p className="text-gray-600 mb-4 text-lg">Select a disease then upload the required inputs</p>
        <div className="flex flex-wrap gap-4">
          {diseases.map(d => (
            <button
              key={d}
              onClick={() => setSelectedDisease(d)}
              className={`px-6 py-2 rounded-full font-medium transition-colors border ${
                selectedDisease === d 
                  ? 'border-yellow-600 text-yellow-800 bg-yellow-50' 
                  : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm transition-all duration-300">
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-yellow-600 mr-3"></div>
            <h3 className="text-xl font-bold text-gray-900">{selectedDisease} disease</h3>
          </div>
          <div className="text-gray-500 text-sm font-medium">
             {selectedDisease === 'Epilepsy' ? 'Clinical notes • EEG' : 'MRI scan • Clinical notes'}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Render MRI Upload OR EEG Input based on disease */}
          {selectedDisease !== 'Epilepsy' ? (
            <div className="border border-dashed border-gray-300 rounded-xl p-6 hover:border-gray-400 transition-colors">
              <div className="flex items-start mb-4">
                <div className="bg-amber-100 p-2 rounded-lg mr-3">
                  <Brain className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">MRI scan</h4>
                  <p className="text-sm text-gray-500">Brain image</p>
                </div>
              </div>

              <div className="relative mt-8">
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.dcm,.nii,.nii.gz"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleFileUpload('mri', file);
                    }
                  }}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="bg-white border rounded-lg py-3 text-center hover:bg-gray-50 transition-colors shadow-sm">
                  {modalityStatus.mri ? (
                    <div className="flex items-center justify-center text-green-600">
                      <CheckCircle className="h-5 w-5 mr-2" />
                      <span className="font-medium text-sm">File uploaded</span>
                    </div>
                  ) : (
                    <span className="text-gray-700 text-sm font-medium">+ Upload MRI image</span>
                  )}
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-4 uppercase tracking-wider">JPG • PNG • DICOM • NIfTI</p>
            </div>
          ) : (
             <div className="border border-dashed border-gray-300 rounded-xl p-6 hover:border-gray-400 transition-colors">
              <div className="flex items-start mb-4">
                <div className="bg-green-100 p-2 rounded-lg mr-3">
                  <Activity className="h-6 w-6 text-green-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">EEG Data</h4>
                  <p className="text-sm text-gray-500">Signal data</p>
                </div>
              </div>
              
              <div className="flex self-stretch bg-gray-100 border rounded-lg p-1 mb-4 mt-2">
                <button
                  onClick={() => setEegInputMode('file')}
                  className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-all ${
                    eegInputMode === 'file'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  File upload
                </button>
                <button
                  onClick={() => setEegInputMode('text')}
                  className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-all ${
                    eegInputMode === 'text'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Type / paste
                </button>
              </div>

              {eegInputMode === 'file' ? (
                <>
                  <div className="relative">
                    <input
                      type="file"
                      accept="*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleFileUpload('eeg', file);
                        }
                      }}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="bg-white border rounded-lg py-3 text-center hover:bg-gray-50 transition-colors shadow-sm">
                      {modalityStatus.eeg ? (
                        <div className="flex items-center justify-center text-green-600">
                          <CheckCircle className="h-5 w-5 mr-2" />
                          <span className="font-medium text-sm">File uploaded</span>
                        </div>
                      ) : (
                        <span className="text-gray-700 text-sm font-medium">+ Upload EEG data</span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-4 uppercase tracking-wider">CSV • TXT • EDF • JSON</p>
                </>
              ) : (
                <>
                  <textarea
                    value={analysisData.eegText}
                    onChange={(e) => handleEegTextChange(e.target.value)}
                    placeholder="Paste EEG numerical data here..."
                    className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none text-sm"
                  />
                  {modalityStatus.eeg && eegInputMode === 'text' && (
                    <div className="mt-2 flex items-center text-green-600">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      <span className="text-sm">Data added</span>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* Clinical Notes Upload */}
          <div className="border border-dashed border-gray-300 rounded-xl p-6 hover:border-gray-400 transition-colors">
            <div className="flex items-start mb-4">
               <div className="bg-amber-100 p-2 rounded-lg mr-3">
                  <FileText className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Clinical notes</h4>
                  <p className="text-sm text-gray-500">Text document</p>
                </div>
            </div>

            <div className="flex self-stretch bg-gray-100 border rounded-lg p-1 mb-4 mt-2">
              <button
                onClick={() => setClinicalNotesMode('file')}
                className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-all ${
                  clinicalNotesMode === 'file'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                File upload
              </button>
              <button
                onClick={() => setClinicalNotesMode('text')}
                className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-all ${
                  clinicalNotesMode === 'text'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Type / paste
              </button>
            </div>

            {clinicalNotesMode === 'file' ? (
              <div className="relative mt-2">
                <input
                  type="file"
                  accept=".txt,.pdf,.doc,.docx"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleFileUpload('clinicalNotes', file);
                    }
                  }}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="bg-white border rounded-lg py-3 text-center hover:bg-gray-50 transition-colors shadow-sm">
                  {modalityStatus.clinicalNotes && analysisData.clinicalNotes.startsWith('File attached:') ? (
                    <div className="flex items-center justify-center text-green-600">
                      <CheckCircle className="h-5 w-5 mr-2" />
                      <span className="font-medium text-sm">File uploaded</span>
                    </div>
                  ) : (
                    <span className="text-gray-700 text-sm font-medium">+ Upload TXT / PDF</span>
                  )}
                </div>
              </div>
            ) : (
              <div className="relative mt-2">
                <textarea
                    value={analysisData.clinicalNotes.startsWith('File attached:') ? '' : analysisData.clinicalNotes}
                    onChange={(e) => handleClinicalNotesChange(e.target.value)}
                    placeholder="Enter clinical notes..."
                    className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-transparent resize-none text-sm mb-2"
                />
                {modalityStatus.clinicalNotes && !analysisData.clinicalNotes.startsWith('File attached:') && (
                  <div className="flex items-center justify-center text-green-600 text-sm mt-1">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    <span className="font-medium">Notes added</span>
                  </div>
                )}
              </div>
            )}
            
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-6 mb-8">
        <label className={`flex items-center px-4 py-2 border rounded-full cursor-pointer transition-colors ${fusionType === 'late' ? 'border-gray-400 bg-gray-50' : 'border-gray-200'}`}>
          <input type="radio" name="fusion" className="hidden" checked={fusionType === 'late'} onChange={() => setFusionType('late')} />
          <span className={`w-3 h-3 rounded-full mr-2 ${fusionType === 'late' ? 'bg-blue-600' : 'bg-transparent border border-gray-300'}`}></span>
          <span className="text-sm font-medium text-gray-800">Late fusion</span>
        </label>
        <label className={`flex items-center px-4 py-2 border rounded-full cursor-pointer transition-colors ${fusionType === 'mid' ? 'border-gray-400 bg-gray-50' : 'border-gray-200'}`}>
          <input type="radio" name="fusion" className="hidden" checked={fusionType === 'mid'} onChange={() => setFusionType('mid')} />
          <span className={`w-3 h-3 rounded-full mr-2 ${fusionType === 'mid' ? 'bg-teal-600' : 'bg-transparent border border-gray-300'}`}></span>
          <span className="text-sm font-medium text-gray-800">Mid fusion</span>
        </label>
        <span className="text-gray-500 text-sm ml-2 hidden sm:inline-block">Both run — results compared side by side</span>
      </div>

      <button
        onClick={startAnalysis}
        disabled={!canStartAnalysis}
        className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
          canStartAnalysis
            ? 'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 shadow-sm'
            : 'border border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
        }`}
      >
        Run {selectedDisease}'s analysis
      </button>
    </div>
  );
};

export default ModalityInputs;