import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

interface DiseaseSection {
  id: string;
  name: string;
  color: string;
  models: { name: string; imagePath: string }[];
}

const diseaseSections: DiseaseSection[] = [
  {
    id: 'alzheimer',
    name: "Alzheimer's Disease",
    color: 'from-purple-500 to-pink-500',
    models: [
      { name: 'Model A — Training Metrics', imagePath: '/results-graphs/alzheimer/model_a.png' },
      { name: 'Model B — Training Metrics', imagePath: '/results-graphs/alzheimer/model_b.png' }
    ]
  },
  {
    id: 'brain-tumor',
    name: 'Brain Tumor',
    color: 'from-indigo-500 to-blue-500',
    models: [
      { name: 'Model A — Training Metrics', imagePath: '/results-graphs/brain_tumor/model_a.png' },
      { name: 'Model B — Training Metrics', imagePath: '/results-graphs/brain_tumor/model_b.png' }
    ]
  },
  {
    id: 'epilepsy',
    name: 'Epilepsy',
    color: 'from-yellow-500 to-orange-500',
    models: [
      { name: 'Model A — Training Metrics', imagePath: '/results-graphs/epilepsy/model_a.png' },
      { name: 'Model B — Training Metrics', imagePath: '/results-graphs/epilepsy/model_b.png' }
    ]
  },
  {
    id: 'stroke',
    name: 'Stroke',
    color: 'from-red-500 to-pink-500',
    models: [
      { name: 'Model A — Training Metrics', imagePath: '/results-graphs/stroke/model_a.svg' },
      { name: 'Model B — Training Metrics', imagePath: '/results-graphs/stroke/model_b.svg' }
    ]
  }
];

const ResultsGraphsPage: React.FC = () => {
  const [activeDisease, setActiveDisease] = useState('alzheimer');
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const [zoomScale, setZoomScale] = useState(1);

  const currentDisease = diseaseSections.find(d => d.id === activeDisease)!;

  const handleImageClick = (imagePath: string) => {
    if (zoomedImage === imagePath) {
      setZoomScale(prev => prev >= 2 ? 1 : prev + 0.5);
    } else {
      setZoomedImage(imagePath);
      setZoomScale(1);
    }
  };

  const closeZoom = () => {
    setZoomedImage(null);
    setZoomScale(1);
  };

  return (
    <div className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Results & Training Graphs</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Training performance graphs for each neurological disorder model. 
            Click on any image to zoom in and out.
          </p>
        </div>

        {/* Disease Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {diseaseSections.map(({ id, name, color }) => (
            <button
              key={id}
              onClick={() => setActiveDisease(id)}
              className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
                activeDisease === id
                  ? `bg-gradient-to-r ${color} text-white shadow-md`
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:shadow-sm'
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        {/* Model Graphs Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {currentDisease.models.map((model, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className={`bg-gradient-to-r ${currentDisease.color} px-6 py-3`}>
                <h3 className="text-white font-semibold">{model.name}</h3>
              </div>
              <div className="p-4">
                <div
                  className="relative cursor-pointer group"
                  onClick={() => handleImageClick(model.imagePath)}
                >
                  <img
                    src={model.imagePath}
                    alt={`${currentDisease.name} - ${model.name}`}
                    className="w-full h-64 object-contain bg-gray-50 rounded-lg"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent && !parent.querySelector('.placeholder-msg')) {
                        const placeholder = document.createElement('div');
                        placeholder.className = 'placeholder-msg w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-sm';
                        placeholder.innerHTML = `<div class="text-center"><p class="font-medium">No image yet</p><p class="text-xs mt-1">Place your training graph at:<br/>${model.imagePath}</p></div>`;
                        parent.appendChild(placeholder);
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-lg flex items-center justify-center">
                    <ZoomIn className="h-8 w-8 text-white opacity-0 group-hover:opacity-80 transition-opacity" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info */}
        <div className="mt-10 bg-blue-50 rounded-xl p-6 text-center">
          <p className="text-blue-800 text-sm">
            {/* <strong>How to add your graphs:</strong> Place your training result images in the{' '}
            <code className="bg-blue-100 px-2 py-0.5 rounded text-xs">public/results-graphs/</code>{' '} */}
            {/* directory under each disease folder (alzheimer, brain_tumor, epilepsy, stroke) as{' '} */}
            {/* <code className="bg-blue-100 px-2 py-0.5 rounded text-xs">model_a.png</code> and{' '}
            <code className="bg-blue-100 px-2 py-0.5 rounded text-xs">model_b.png</code>. */}
          </p>
        </div>
      </div>

      {/* Zoom Overlay */}
      {zoomedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-8"
          onClick={closeZoom}
        >
          <button
            onClick={closeZoom}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
          >
            <X className="h-8 w-8" />
          </button>
          <img
            src={zoomedImage}
            alt="Zoomed training graph"
            className="max-w-full max-h-full object-contain transition-transform duration-300 cursor-zoom-in"
            style={{ transform: `scale(${zoomScale})` }}
            onClick={(e) => {
              e.stopPropagation();
              setZoomScale(prev => prev >= 2.5 ? 1 : prev + 0.5);
            }}
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm">
            Click image to zoom · {Math.round(zoomScale * 100)}% · Click outside or ✕ to close
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsGraphsPage;
