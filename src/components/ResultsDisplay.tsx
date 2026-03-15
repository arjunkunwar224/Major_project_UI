import React from 'react';
import { AlertTriangle, CheckCircle, Info, RefreshCw } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { PredictionResult } from '../types';

const ResultsDisplay: React.FC = () => {
  const { fusionResults, setCurrentStep, setIsAnalyzing, setFusionResults } = useAppContext();

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'High':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'Medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Low':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case 'High':
        return AlertTriangle;
      case 'Medium':
        return Info;
      case 'Low':
        return CheckCircle;
      default:
        return Info;
    }
  };

  const startNewAnalysis = () => {
    setCurrentStep(0);
    setIsAnalyzing(false);
    setFusionResults(null);
  };

  const renderPredictionCard = (prediction: PredictionResult, index: number) => {
    const RiskIcon = getRiskIcon(prediction.riskLevel);
    return (
      <div
        key={index}
        className={`bg-white rounded-lg border p-4 shadow-sm hover:shadow-md transition-all duration-200 ${getRiskColor(prediction.riskLevel).split(' ')[2]}`}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-full ${getRiskColor(prediction.riskLevel)}`}>
              <RiskIcon className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">{prediction.condition}</h4>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getRiskColor(prediction.riskLevel)}`}>
                {prediction.riskLevel} Risk
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-gray-900">
              {Math.round(prediction.confidence * 100)}%
            </div>
            <div className="text-xs text-gray-500">Confidence</div>
          </div>
        </div>

        <div className="mb-3">
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div
              className={`h-1.5 rounded-full transition-all duration-500 ${
                prediction.confidence >= 0.7
                  ? 'bg-gradient-to-r from-red-400 to-red-600'
                  : prediction.confidence >= 0.4
                  ? 'bg-gradient-to-r from-yellow-400 to-yellow-600'
                  : 'bg-gradient-to-r from-green-400 to-green-600'
              }`}
              style={{ width: `${prediction.confidence * 100}%` }}
            ></div>
          </div>
        </div>

        <div>
          <h5 className="font-medium text-gray-800 mb-1 text-xs">Recommendations</h5>
          <ul className="space-y-1">
            {prediction.recommendations.map((rec, recIndex) => (
              <li key={recIndex} className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                <span className="text-gray-600 text-xs">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  const lateFusion = fusionResults?.lateFusion || [];
  const midFusion = fusionResults?.midFusion || [];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h3 className="text-3xl font-bold text-gray-900 mb-3">Analysis Complete</h3>
        <p className="text-gray-600">
          Side-by-side comparison of Late Fusion and Mid Fusion model predictions
        </p>
      </div>

      {/* Side by Side Comparison */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Late Fusion Column */}
        <div>
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-xl px-6 py-4">
            <h3 className="text-lg font-bold">Late Fusion Model</h3>
            <p className="text-blue-100 text-sm">Individual modality processing → Combined prediction</p>
          </div>
          <div className="bg-gray-50 rounded-b-xl p-4 space-y-4 border border-t-0 border-gray-200">
            {lateFusion.map((pred, i) => renderPredictionCard(pred, i))}
          </div>
        </div>

        {/* Mid Fusion Column */}
        <div>
          <div className="bg-gradient-to-r from-teal-600 to-green-600 text-white rounded-t-xl px-6 py-4">
            <h3 className="text-lg font-bold">Mid Fusion Model</h3>
            <p className="text-teal-100 text-sm">Intermediate feature fusion → Unified prediction</p>
          </div>
          <div className="bg-gray-50 rounded-b-xl p-4 space-y-4 border border-t-0 border-gray-200">
            {midFusion.map((pred, i) => renderPredictionCard(pred, i))}
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-blue-50 rounded-xl p-6 mb-8">
        <h4 className="font-semibold text-blue-900 mb-2">Important Notice</h4>
        <p className="text-blue-800 text-sm leading-relaxed">
          These results are generated by AI models for research and educational purposes. 
          They should not replace professional medical diagnosis or treatment decisions. 
          Please consult with qualified healthcare professionals for proper medical evaluation and care.
        </p>
      </div>

      <div className="flex justify-center">
        <button
          onClick={startNewAnalysis}
          className="flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-300 transform hover:scale-105"
        >
          <RefreshCw className="h-5 w-5" />
          <span>New Analysis</span>
        </button>
      </div>
    </div>
  );
};

export default ResultsDisplay;