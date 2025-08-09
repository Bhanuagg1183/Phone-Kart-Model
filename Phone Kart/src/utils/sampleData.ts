import { PhoneSpecs, SampleData } from '../types/types';
import { predictPrice } from './mlModel';

// Generate realistic sample data for demonstration
export function generateSampleData(): SampleData[] {
  const samplePhones: PhoneSpecs[] = [
    // Low-end phones
    {
      battery_power: 2500, blue: true, clock_speed: 1.5, dual_sim: true, fc: 8,
      four_g: false, int_memory: 16, m_deep: 0.9, mobile_wt: 160, n_cores: 4,
      pc: 12, px_height: 1280, px_width: 720, ram: 2048, sc_h: 12.5, sc_w: 6.5,
      talk_time: 15, three_g: true, touch_screen: true, wifi: true
    },
    {
      battery_power: 2800, blue: true, clock_speed: 1.6, dual_sim: true, fc: 5,
      four_g: true, int_memory: 32, m_deep: 0.8, mobile_wt: 170, n_cores: 4,
      pc: 13, px_height: 1440, px_width: 720, ram: 3072, sc_h: 13.0, sc_w: 6.8,
      talk_time: 18, three_g: true, touch_screen: true, wifi: true
    },
    // Medium-end phones
    {
      battery_power: 3500, blue: true, clock_speed: 2.0, dual_sim: true, fc: 16,
      four_g: true, int_memory: 64, m_deep: 0.8, mobile_wt: 175, n_cores: 6,
      pc: 24, px_height: 1920, px_width: 1080, ram: 4096, sc_h: 14.0, sc_w: 7.0,
      talk_time: 20, three_g: true, touch_screen: true, wifi: true
    },
    {
      battery_power: 4000, blue: true, clock_speed: 2.2, dual_sim: true, fc: 20,
      four_g: true, int_memory: 128, m_deep: 0.7, mobile_wt: 180, n_cores: 6,
      pc: 32, px_height: 2220, px_width: 1080, ram: 6144, sc_h: 14.5, sc_w: 7.2,
      talk_time: 22, three_g: true, touch_screen: true, wifi: true
    },
    // High-end phones
    {
      battery_power: 4500, blue: true, clock_speed: 2.8, dual_sim: true, fc: 32,
      four_g: true, int_memory: 256, m_deep: 0.7, mobile_wt: 185, n_cores: 8,
      pc: 48, px_height: 2400, px_width: 1080, ram: 8192, sc_h: 15.0, sc_w: 7.5,
      talk_time: 24, three_g: true, touch_screen: true, wifi: true
    },
    {
      battery_power: 5000, blue: true, clock_speed: 3.0, dual_sim: true, fc: 40,
      four_g: true, int_memory: 512, m_deep: 0.6, mobile_wt: 190, n_cores: 8,
      pc: 64, px_height: 2778, px_width: 1284, ram: 12288, sc_h: 15.5, sc_w: 7.8,
      talk_time: 26, three_g: true, touch_screen: true, wifi: true
    },
    // Very high-end phones
    {
      battery_power: 5500, blue: true, clock_speed: 3.2, dual_sim: true, fc: 44,
      four_g: true, int_memory: 1024, m_deep: 0.6, mobile_wt: 195, n_cores: 10,
      pc: 108, px_height: 3200, px_width: 1440, ram: 16384, sc_h: 16.0, sc_w: 8.0,
      talk_time: 28, three_g: true, touch_screen: true, wifi: true
    },
  ];

  const samples: SampleData[] = [];
  
  // Generate multiple samples with variations
  for (let i = 0; i < 200; i++) {
    const basePhone = samplePhones[i % samplePhones.length];
    
    // Add some random variation to create realistic dataset
    const specs: PhoneSpecs = {
      ...basePhone,
      battery_power: basePhone.battery_power + Math.random() * 500 - 250,
      ram: basePhone.ram + Math.random() * 2048 - 1024,
      clock_speed: basePhone.clock_speed + Math.random() * 0.4 - 0.2,
      pc: Math.max(2, basePhone.pc + Math.random() * 10 - 5),
      fc: Math.max(2, basePhone.fc + Math.random() * 8 - 4),
      int_memory: Math.max(8, basePhone.int_memory + Math.random() * 32 - 16),
      mobile_wt: Math.max(100, basePhone.mobile_wt + Math.random() * 30 - 15),
    };
    
    // Determine actual price range based on specs
    let actualPriceRange: number;
    if (specs.ram < 3072) actualPriceRange = 0;
    else if (specs.ram < 6144) actualPriceRange = 1;
    else if (specs.ram < 10240) actualPriceRange = 2;
    else actualPriceRange = 3;
    
    const prediction = predictPrice(specs);
    const accuracy = prediction.priceRange === actualPriceRange;
    
    samples.push({
      id: i + 1,
      specs,
      actualPriceRange,
      predictedPriceRange: prediction.priceRange,
      accuracy,
    });
  }
  
  return samples;
}