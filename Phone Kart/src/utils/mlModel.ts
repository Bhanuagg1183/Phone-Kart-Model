import { PhoneSpecs, PredictionResult, FeatureImportance } from '../types/types';

// Simulated ML model weights based on realistic feature importance for phone pricing
const featureWeights = {
  ram: 0.25,
  battery_power: 0.15,
  px_height: 0.12,
  px_width: 0.12,
  int_memory: 0.1,
  pc: 0.08,
  four_g: 0.06,
  clock_speed: 0.05,
  n_cores: 0.04,
  fc: 0.03,
  mobile_wt: -0.02,
  sc_h: 0.02,
  sc_w: 0.02,
  talk_time: 0.01,
  blue: 0.01,
  wifi: 0.01,
  touch_screen: 0.01,
  dual_sim: 0.005,
  three_g: 0.005,
  m_deep: -0.005,
};

const priceLabels = [
  'Low Cost',
  'Medium Cost', 
  'High Cost',
  'Very High Cost'
];

const priceRanges = [
  '$100 - $300',
  '$300 - $600',
  '$600 - $1000',
  '$1000+'
];

export function predictPrice(specs: PhoneSpecs): PredictionResult {
  // Normalize features and calculate weighted score
  let score = 0;
  
  // Key features with higher weights
  score += (specs.ram / 8192) * featureWeights.ram; // Normalize RAM (8GB baseline)
  score += (specs.battery_power / 4000) * featureWeights.battery_power; // 4000mAh baseline
  score += (specs.px_height / 1920) * featureWeights.px_height; // 1920px baseline
  score += (specs.px_width / 1080) * featureWeights.px_width; // 1080px baseline
  score += (specs.int_memory / 64) * featureWeights.int_memory; // 64GB baseline
  score += (specs.pc / 48) * featureWeights.pc; // 48MP baseline
  score += (specs.clock_speed / 2.5) * featureWeights.clock_speed; // 2.5GHz baseline
  score += (specs.n_cores / 8) * featureWeights.n_cores; // 8 cores baseline
  score += (specs.fc / 32) * featureWeights.fc; // 32MP baseline
  
  // Binary features
  score += specs.four_g ? featureWeights.four_g : 0;
  score += specs.blue ? featureWeights.blue : 0;
  score += specs.wifi ? featureWeights.wifi : 0;
  score += specs.touch_screen ? featureWeights.touch_screen : 0;
  score += specs.dual_sim ? featureWeights.dual_sim : 0;
  score += specs.three_g ? featureWeights.three_g : 0;
  
  // Physical features (some negative impact)
  score += (specs.mobile_wt / 200) * featureWeights.mobile_wt; // 200g baseline
  score += (specs.m_deep / 1) * featureWeights.m_deep; // 1cm baseline
  score += (specs.sc_h / 15) * featureWeights.sc_h; // 15cm baseline
  score += (specs.sc_w / 7) * featureWeights.sc_w; // 7cm baseline
  score += (specs.talk_time / 24) * featureWeights.talk_time; // 24hrs baseline

  // Apply sigmoid-like transformation and map to price ranges
  const normalizedScore = 1 / (1 + Math.exp(-score * 3));
  
  let priceRange: number;
  let confidence: number;
  
  if (normalizedScore < 0.25) {
    priceRange = 0;
    confidence = Math.min(95, 60 + (0.25 - normalizedScore) * 140);
  } else if (normalizedScore < 0.5) {
    priceRange = 1;
    confidence = Math.min(95, 70 + Math.abs(0.375 - normalizedScore) * 100);
  } else if (normalizedScore < 0.75) {
    priceRange = 2;
    confidence = Math.min(95, 75 + Math.abs(0.625 - normalizedScore) * 80);
  } else {
    priceRange = 3;
    confidence = Math.min(95, 80 + (normalizedScore - 0.75) * 60);
  }

  // Calculate feature importance for explanation
  const featureImportance = calculateFeatureImportance(specs);
  
  return {
    priceRange,
    priceLabel: priceLabels[priceRange],
    confidence: Math.round(confidence),
    estimatedPrice: priceRanges[priceRange],
    featureImportance,
    explanation: generateExplanation(specs, priceRange, featureImportance)
  };
}

function calculateFeatureImportance(specs: PhoneSpecs): FeatureImportance[] {
  const features: FeatureImportance[] = [
    {
      feature: 'RAM',
      importance: Math.abs(featureWeights.ram),
      value: `${specs.ram} MB`,
      impact: specs.ram > 4096 ? 'positive' : specs.ram > 2048 ? 'neutral' : 'negative'
    },
    {
      feature: 'Battery Power',
      importance: Math.abs(featureWeights.battery_power),
      value: `${specs.battery_power} mAh`,
      impact: specs.battery_power > 3500 ? 'positive' : specs.battery_power > 2500 ? 'neutral' : 'negative'
    },
    {
      feature: 'Screen Resolution',
      importance: (Math.abs(featureWeights.px_height) + Math.abs(featureWeights.px_width)) / 2,
      value: `${specs.px_width} x ${specs.px_height}`,
      impact: (specs.px_width * specs.px_height) > 2073600 ? 'positive' : 'neutral' // 1920x1080 baseline
    },
    {
      feature: 'Internal Memory',
      importance: Math.abs(featureWeights.int_memory),
      value: `${specs.int_memory} GB`,
      impact: specs.int_memory > 64 ? 'positive' : specs.int_memory > 32 ? 'neutral' : 'negative'
    },
    {
      feature: 'Primary Camera',
      importance: Math.abs(featureWeights.pc),
      value: `${specs.pc} MP`,
      impact: specs.pc > 20 ? 'positive' : specs.pc > 12 ? 'neutral' : 'negative'
    },
    {
      feature: '4G Support',
      importance: Math.abs(featureWeights.four_g),
      value: specs.four_g,
      impact: specs.four_g ? 'positive' : 'negative'
    }
  ];
  
  return features.sort((a, b) => b.importance - a.importance);
}

function generateExplanation(specs: PhoneSpecs, priceRange: number, featureImportance: FeatureImportance[]): string {
  const topFeatures = featureImportance.slice(0, 3);
  const positiveFeatures = topFeatures.filter(f => f.impact === 'positive');
  const negativeFeatures = topFeatures.filter(f => f.impact === 'negative');
  
  let explanation = `This phone is classified as ${priceLabels[priceRange]} based on its specifications. `;
  
  if (positiveFeatures.length > 0) {
    explanation += `Key premium features include: ${positiveFeatures.map(f => f.feature.toLowerCase()).join(', ')}. `;
  }
  
  if (negativeFeatures.length > 0) {
    explanation += `Lower-end aspects: ${negativeFeatures.map(f => f.feature.toLowerCase()).join(', ')}. `;
  }
  
  explanation += `The model's confidence in this prediction is ${Math.round(featureImportance[0].importance * 100)}% based on feature analysis.`;
  
  return explanation;
}