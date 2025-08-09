import React, { useState } from 'react';
import { Smartphone, Zap, Camera, Cpu, HardDrive, Battery, Wifi, Bluetooth } from 'lucide-react';
import { PhoneSpecs } from '../types/types';

interface PredictionFormProps {
  onPredict: (specs: PhoneSpecs) => void;
}

const PredictionForm: React.FC<PredictionFormProps> = ({ onPredict }) => {
  const [specs, setSpecs] = useState<PhoneSpecs>({
    battery_power: 3000,
    blue: true,
    clock_speed: 2.2,
    dual_sim: true,
    fc: 16,
    four_g: true,
    int_memory: 64,
    m_deep: 0.8,
    mobile_wt: 180,
    n_cores: 8,
    pc: 48,
    px_height: 1920,
    px_width: 1080,
    ram: 6144,
    sc_h: 14.5,
    sc_w: 7.0,
    talk_time: 18,
    three_g: true,
    touch_screen: true,
    wifi: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict(specs);
  };

  const handleInputChange = (field: keyof PhoneSpecs, value: string | boolean) => {
    setSpecs(prev => ({
      ...prev,
      [field]: typeof value === 'boolean' ? value : parseFloat(value) || 0
    }));
  };

  const inputSections = [
    {
      title: 'Performance',
      icon: Cpu,
      fields: [
        { key: 'ram', label: 'RAM (MB)', type: 'number', step: 256, min: 512, max: 16384 },
        { key: 'clock_speed', label: 'Clock Speed (GHz)', type: 'number', step: 0.1, min: 0.5, max: 3.5 },
        { key: 'n_cores', label: 'CPU Cores', type: 'number', step: 1, min: 1, max: 12 },
        { key: 'int_memory', label: 'Internal Memory (GB)', type: 'number', step: 8, min: 8, max: 1024 },
      ]
    },
    {
      title: 'Display',
      icon: Smartphone,
      fields: [
        { key: 'px_width', label: 'Screen Width (px)', type: 'number', step: 1, min: 480, max: 1440 },
        { key: 'px_height', label: 'Screen Height (px)', type: 'number', step: 1, min: 800, max: 3200 },
        { key: 'sc_w', label: 'Screen Width (cm)', type: 'number', step: 0.1, min: 5, max: 8 },
        { key: 'sc_h', label: 'Screen Height (cm)', type: 'number', step: 0.1, min: 10, max: 18 },
      ]
    },
    {
      title: 'Camera',
      icon: Camera,
      fields: [
        { key: 'pc', label: 'Primary Camera (MP)', type: 'number', step: 1, min: 2, max: 108 },
        { key: 'fc', label: 'Front Camera (MP)', type: 'number', step: 1, min: 2, max: 50 },
      ]
    },
    {
      title: 'Battery & Physical',
      icon: Battery,
      fields: [
        { key: 'battery_power', label: 'Battery (mAh)', type: 'number', step: 100, min: 1000, max: 6000 },
        { key: 'talk_time', label: 'Talk Time (hrs)', type: 'number', step: 1, min: 2, max: 30 },
        { key: 'mobile_wt', label: 'Weight (g)', type: 'number', step: 5, min: 80, max: 300 },
        { key: 'm_deep', label: 'Depth (cm)', type: 'number', step: 0.1, min: 0.5, max: 2 },
      ]
    }
  ];

  const connectivityFeatures = [
    { key: 'four_g', label: '4G Support', icon: Zap },
    { key: 'three_g', label: '3G Support', icon: Wifi },
    { key: 'wifi', label: 'WiFi', icon: Wifi },
    { key: 'blue', label: 'Bluetooth', icon: Bluetooth },
    { key: 'touch_screen', label: 'Touch Screen', icon: Smartphone },
    { key: 'dual_sim', label: 'Dual SIM', icon: Smartphone },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
          <Smartphone className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Phone Specifications</h2>
          <p className="text-slate-600">Enter the technical details of your mobile device</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {inputSections.map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.title} className="border border-slate-200 rounded-xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Icon className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-slate-900">{section.title}</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {section.fields.map((field) => (
                  <div key={field.key}>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      step={field.step}
                      min={field.min}
                      max={field.max}
                      value={specs[field.key as keyof PhoneSpecs] as number}
                      onChange={(e) => handleInputChange(field.key as keyof PhoneSpecs, e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      required
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Connectivity Features */}
        <div className="border border-slate-200 rounded-xl p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Wifi className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-slate-900">Connectivity Features</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {connectivityFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.key} className="flex items-center space-x-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                  <Icon className="w-5 h-5 text-slate-600" />
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={specs[feature.key as keyof PhoneSpecs] as boolean}
                      onChange={(e) => handleInputChange(feature.key as keyof PhoneSpecs, e.target.checked)}
                      className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-slate-700">{feature.label}</span>
                  </label>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-8 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
        >
          Predict Price Range
        </button>
      </form>
    </div>
  );
};

export default PredictionForm;