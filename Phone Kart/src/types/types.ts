export interface PhoneSpecs {
  battery_power: number;
  blue: boolean;
  clock_speed: number;
  dual_sim: boolean;
  fc: number;
  four_g: boolean;
  int_memory: number;
  m_deep: number;
  mobile_wt: number;
  n_cores: number;
  pc: number;
  px_height: number;
  px_width: number;
  ram: number;
  sc_h: number;
  sc_w: number;
  talk_time: number;
  three_g: boolean;
  touch_screen: boolean;
  wifi: boolean;
}

export interface PredictionResult {
  priceRange: number;
  priceLabel: string;
  confidence: number;
  estimatedPrice: string;
  featureImportance: FeatureImportance[];
  explanation: string;
}

export interface FeatureImportance {
  feature: string;
  importance: number;
  value: string | number | boolean;
  impact: 'positive' | 'negative' | 'neutral';
}

export interface SampleData {
  id: number;
  specs: PhoneSpecs;
  actualPriceRange: number;
  predictedPriceRange: number;
  accuracy: boolean;
}