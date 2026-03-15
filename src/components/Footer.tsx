import React from 'react';
import { Brain } from 'lucide-react';

interface FooterProps {
  setActiveSection: (section: string) => void;
}

const Footer: React.FC<FooterProps> = ({ setActiveSection }) => {
  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'conditions', label: 'Conditions' },
    { id: 'analysis', label: 'Analysis' },
    { id: 'results-graphs', label: 'Results & Graphs' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Project Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-2 rounded-lg">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold">Major Project</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Multi Modal AI System for the Detection of Neurological Disorder. 
              Integrating MRI, EEG, and Clinical Notes through Late Fusion and Mid Fusion 
              deep learning models for comprehensive neurological assessment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <button
                    onClick={() => setActiveSection(id)}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Detected Disorders */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">Disorders Detected</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Alzheimer's Disease</li>
              <li>Brain Tumor</li>
              <li>Epilepsy</li>
              <li>Stroke</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            Multi Modal AI System for the Detection of Neurological Disorder — Major Project.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
