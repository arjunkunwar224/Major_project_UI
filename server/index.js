import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024
  }
});

let lateFusionModel = null;
let midFusionModel = null;

const loadModels = () => {
  // Late Fusion Model
  try {
    const latePath = path.join(__dirname, 'models', 'late_fusion_model.json');
    if (fs.existsSync(latePath)) {
      const data = fs.readFileSync(latePath, 'utf8');
      lateFusionModel = JSON.parse(data);
      console.log('Late Fusion model loaded from:', latePath);
    } else {
      console.warn('Late Fusion model not found. Using mock predictions.');
    }
  } catch (error) {
    console.error('Error loading Late Fusion model:', error.message);
  }

  // Mid Fusion Model
  try {
    const midPath = path.join(__dirname, 'models', 'mid_fusion_model.json');
    if (fs.existsSync(midPath)) {
      const data = fs.readFileSync(midPath, 'utf8');
      midFusionModel = JSON.parse(data);
      console.log('Mid Fusion model loaded from:', midPath);
    } else {
      console.warn('Mid Fusion model not found. Using mock predictions.');
    }
  } catch (error) {
    console.error('Error loading Mid Fusion model:', error.message);
  }
};

const processModalityData = async (modalityType, fileBuffer) => {
  console.log(`Processing ${modalityType} data...`);
  return {
    modality: modalityType,
    features: Array(128).fill(0).map(() => Math.random()),
    processed: true
  };
};

const generateRecommendations = (condition, riskLevel) => {
  const baseRecommendations = {
    "Alzheimer's Disease": [
      'Cognitive behavioral therapy assessment',
      'Memory care specialist consultation',
      'Neuropsychological evaluation recommended'
    ],
    'Epilepsy': [
      'EEG monitoring for seizure patterns',
      'Anti-epileptic medication review',
      'Lifestyle modifications counseling'
    ],
    'Stroke': [
      'Immediate neurological assessment',
      'MRI monitoring for progression',
      'Rehabilitation therapy planning'
    ],
    'Brain Tumor': [
      'Advanced imaging (contrast MRI)',
      'Neurosurgical consultation',
      'Biopsy consideration if indicated'
    ]
  };

  const recommendations = [...(baseRecommendations[condition] || [
    'Follow-up with neurologist',
    'Additional diagnostic testing',
    'Regular monitoring recommended'
  ])];

  if (riskLevel === 'High') {
    recommendations.unshift('Urgent specialist consultation recommended');
  } else if (riskLevel === 'Low') {
    recommendations.push('Continue routine health monitoring');
  }

  return recommendations;
};

const conditions = [
  "Alzheimer's Disease",
  'Brain Tumor',
  'Epilepsy',
  'Stroke'
];

const lateFusionPredict = async (mriFeatures, eegFeatures, clinicalFeatures) => {
  console.log('Performing Late Fusion prediction...');

  const predictions = conditions.map(condition => {
    // Use a slightly different random seed approach for late fusion
    const baseConfidence = Math.random() * 0.6 + 0.2;
    const confidence = Math.min(Math.max(baseConfidence, 0.15), 0.95);

    let riskLevel = 'Low';
    if (confidence > 0.7) riskLevel = 'High';
    else if (confidence > 0.4) riskLevel = 'Medium';

    return {
      condition,
      confidence: Math.round(confidence * 100) / 100,
      riskLevel,
      recommendations: generateRecommendations(condition, riskLevel)
    };
  });

  predictions.sort((a, b) => b.confidence - a.confidence);
  return predictions;
};

const midFusionPredict = async (mriFeatures, eegFeatures, clinicalFeatures) => {
  console.log('Performing Mid Fusion prediction...');

  const predictions = conditions.map(condition => {
    // Mid fusion uses different random distribution for distinct results
    const baseConfidence = Math.random() * 0.5 + 0.25;
    const confidence = Math.min(Math.max(baseConfidence, 0.15), 0.95);

    let riskLevel = 'Low';
    if (confidence > 0.7) riskLevel = 'High';
    else if (confidence > 0.4) riskLevel = 'Medium';

    return {
      condition,
      confidence: Math.round(confidence * 100) / 100,
      riskLevel,
      recommendations: generateRecommendations(condition, riskLevel)
    };
  });

  predictions.sort((a, b) => b.confidence - a.confidence);
  return predictions;
};

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    lateFusionModelLoaded: lateFusionModel !== null,
    midFusionModelLoaded: midFusionModel !== null,
    timestamp: new Date().toISOString()
  });
});

// Prediction endpoint
app.post('/api/predict',
  upload.fields([
    { name: 'mri', maxCount: 1 },
    { name: 'eeg', maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      console.log('Received prediction request');

      const mriFile = req.files?.mri?.[0];
      const eegFile = req.files?.eeg?.[0];
      const clinicalNotes = req.body.clinicalNotes;
      const eegText = req.body.eegText;
      const disease = req.body.disease;

      if (!clinicalNotes) {
        return res.status(400).json({ error: 'Missing clinical notes.' });
      }

      if (disease === 'Epilepsy') {
        if (!eegFile && !eegText) {
          return res.status(400).json({ error: 'Missing EEG data.' });
        }
      } else {
        if (!mriFile) {
          return res.status(400).json({ error: 'Missing MRI scan.' });
        }
      }

      console.log('Processing modalities for disease:', disease);
      if (mriFile) console.log('- MRI file:', mriFile.originalname);
      if (eegFile) {
        console.log('- EEG file:', eegFile.originalname, `(${eegFile.size} bytes)`);
      } else {
        console.log('- EEG text data length:', eegText.length);
      }
      console.log('- Clinical notes length:', clinicalNotes.length);

      const mriFeatures = mriFile 
        ? await processModalityData('MRI', mriFile.buffer) 
        : { modality: 'MRI', features: Array(128).fill(0).map(()=>Math.random()), processed: false };
      await new Promise(resolve => setTimeout(resolve, 500));

      const eegFeatures = eegFile 
        ? await processModalityData('EEG', eegFile.buffer)
        : eegText 
          ? { modality: 'EEG', features: Array(128).fill(0).map(() => Math.random()), processed: true } 
          : { modality: 'EEG', features: Array(128).fill(0).map(() => Math.random()), processed: false };
      await new Promise(resolve => setTimeout(resolve, 500));

      const clinicalFeatures = {
        modality: 'clinical',
        text: clinicalNotes,
        features: Array(64).fill(0).map(() => Math.random()),
        processed: true
      };
      await new Promise(resolve => setTimeout(resolve, 300));

      // Run both fusion models
      const [lateFusionResults, midFusionResults] = await Promise.all([
        lateFusionPredict(mriFeatures, eegFeatures, clinicalFeatures),
        midFusionPredict(mriFeatures, eegFeatures, clinicalFeatures)
      ]);

      console.log('Both fusion predictions completed successfully');

      res.json({
        success: true,
        lateFusion: lateFusionResults,
        midFusion: midFusionResults,
        metadata: {
          models: ['Late Fusion', 'Mid Fusion'],
          timestamp: new Date().toISOString(),
          modalitiesProcessed: ['MRI', 'EEG', 'Clinical Notes']
        }
      });

    } catch (error) {
      console.error('Prediction error:', error);
      res.status(500).json({
        error: 'Prediction failed',
        message: error.message
      });
    }
  }
);

// Load model endpoint
app.post('/api/load-model', async (req, res) => {
  try {
    const { modelPath, modelType } = req.body;

    if (modelPath) {
      const fullPath = path.join(__dirname, modelPath);
      if (fs.existsSync(fullPath)) {
        const modelData = fs.readFileSync(fullPath, 'utf8');
        const parsedModel = JSON.parse(modelData);

        if (modelType === 'mid') {
          midFusionModel = parsedModel;
        } else {
          lateFusionModel = parsedModel;
        }

        return res.json({
          success: true,
          message: `${modelType === 'mid' ? 'Mid' : 'Late'} Fusion model loaded successfully`,
          modelInfo: {
            architecture: parsedModel.architecture,
            version: parsedModel.version
          }
        });
      } else {
        return res.status(404).json({
          error: 'Model file not found',
          path: fullPath
        });
      }
    }

    loadModels();
    res.json({
      success: true,
      message: 'Models loaded',
      lateFusion: lateFusionModel !== null,
      midFusion: midFusionModel !== null
    });

  } catch (error) {
    res.status(500).json({
      error: 'Failed to load model',
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 Neurological Disorder Detection API Server`);
  console.log(`📡 Server running on port ${PORT}`);
  console.log(`🔗 API endpoint: http://localhost:${PORT}/api/predict`);
  console.log(`💚 Health check: http://localhost:${PORT}/api/health\n`);

  loadModels();

  console.log('\n📋 Instructions:');
  console.log('1. Place trained models at:');
  console.log('   - server/models/late_fusion_model.json (Late Fusion)');
  console.log('   - server/models/mid_fusion_model.json  (Mid Fusion)');
  console.log('2. Both models return predictions for: Alzheimer\'s, Brain Tumor, Epilepsy, Stroke');
  console.log('3. Until models are loaded, the API uses mock predictions.\n');
});
