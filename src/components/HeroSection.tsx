import React, { useState, useEffect } from 'react';
import { ArrowRight, Shield, Zap, Target, Upload, Cpu, BarChart2 } from 'lucide-react';

interface HeroSectionProps {
  onStartAnalysis: () => void;
}

const AnimatedCounter: React.FC<{ end: number; label: string; suffix?: string }> = ({ end, label, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = end / (duration / 30);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);
    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-blue-600">
        {count}{suffix}
      </div>
      <div className="text-sm text-gray-500 mt-1">{label}</div>
    </div>
  );
};

const HeroSection: React.FC<HeroSectionProps> = ({ onStartAnalysis }) => {
  const features = [
    {
      icon: Shield,
      title: 'Early Detection',
      description: 'Advanced AI for early identification of neurological disorders'
    },
    {
      icon: Zap,
      title: 'Multimodal Analysis',
      description: 'Integrates MRI, EEG, and clinical notes for comprehensive assessment'
    },
    {
      icon: Target,
      title: 'High Accuracy',
      description: 'Deep learning models trained on extensive medical datasets'
    }
  ];

  const workflowSteps = [
    { icon: Upload, label: 'Upload Data', desc: 'MRI, EEG & Clinical Notes' },
    { icon: Cpu, label: 'AI Processing', desc: 'Late & Mid Fusion Models' },
    { icon: BarChart2, label: 'View Results', desc: 'Side-by-Side Comparison' }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-teal-50 min-h-screen">
      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Multi Modal AI System for
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              {' '}Neurological{' '}
            </span>
            Disorder Detection
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Our multimodal deep learning system integrates MRI scans, EEG signals, and clinical notes 
            to detect neurological disorders including Alzheimer's, Epilepsy, Stroke, 
            and Brain Tumors using Late Fusion and Mid Fusion models.
          </p>
          <button
            onClick={onStartAnalysis}
            className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2 shadow-lg"
          >
            <span>Start Analysis</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        {/* Stats Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 animate-slide-up">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <AnimatedCounter end={4} label="Disorders Detected" />
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <AnimatedCounter end={3} label="Input Modalities" />
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <AnimatedCounter end={2} label="Fusion Models" />
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <AnimatedCounter end={80} label="Accuracy Target" suffix="%" />
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 animate-slide-up">
          {features.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="bg-gradient-to-r from-blue-100 to-teal-100 rounded-lg p-3 inline-block mb-4">
                <Icon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-2xl p-8 shadow-lg animate-slide-up">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">How It Works</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            {workflowSteps.map(({ icon: Icon, label, desc }, index) => (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center text-center p-4 flex-1 max-w-[200px]">
                  <div className="bg-gradient-to-r from-blue-100 to-teal-100 rounded-full p-4 mb-3">
                    <Icon className="h-7 w-7 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 text-sm">{label}</h4>
                  <p className="text-gray-500 text-xs mt-1">{desc}</p>
                </div>
                {index < workflowSteps.length - 1 && (
                  <ArrowRight className="h-5 w-5 text-gray-400 hidden md:block flex-shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;