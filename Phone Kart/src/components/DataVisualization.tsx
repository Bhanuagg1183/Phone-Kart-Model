import React, { useState, useEffect } from 'react';
import { BarChart3, PieChart, TrendingUp, Database, Smartphone, Zap } from 'lucide-react';
import { generateSampleData } from '../utils/sampleData';

const DataVisualization: React.FC = () => {
  const [sampleData, setSampleData] = useState(generateSampleData());
  const [activeChart, setActiveChart] = useState<'distribution' | 'features' | 'correlation'>('distribution');

  useEffect(() => {
    setSampleData(generateSampleData());
  }, []);

  const priceDistribution = [
    { label: 'Low Cost', count: sampleData.filter(d => d.actualPriceRange === 0).length, color: 'bg-green-500' },
    { label: 'Medium Cost', count: sampleData.filter(d => d.actualPriceRange === 1).length, color: 'bg-blue-500' },
    { label: 'High Cost', count: sampleData.filter(d => d.actualPriceRange === 2).length, color: 'bg-orange-500' },
    { label: 'Very High Cost', count: sampleData.filter(d => d.actualPriceRange === 3).length, color: 'bg-red-500' },
  ];

  const modelAccuracy = (sampleData.filter(d => d.accuracy).length / sampleData.length * 100).toFixed(1);

  const featureAverages = {
    ram: Math.round(sampleData.reduce((acc, d) => acc + d.specs.ram, 0) / sampleData.length),
    battery: Math.round(sampleData.reduce((acc, d) => acc + d.specs.battery_power, 0) / sampleData.length),
    camera: Math.round(sampleData.reduce((acc, d) => acc + d.specs.pc, 0) / sampleData.length),
    storage: Math.round(sampleData.reduce((acc, d) => acc + d.specs.int_memory, 0) / sampleData.length),
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Dataset Analysis & Insights</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Explore the mobile phone dataset with interactive visualizations showing price distributions, 
          feature correlations, and model performance metrics.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Database className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">{sampleData.length}</div>
          <div className="text-sm text-slate-600">Total Samples</div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">{modelAccuracy}%</div>
          <div className="text-sm text-slate-600">Model Accuracy</div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Smartphone className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">20</div>
          <div className="text-sm text-slate-600">Features</div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">4</div>
          <div className="text-sm text-slate-600">Price Categories</div>
        </div>
      </div>

      {/* Chart Navigation */}
      <div className="flex justify-center">
        <div className="bg-white rounded-xl p-2 shadow-md border border-slate-200">
          {[
            { id: 'distribution', label: 'Price Distribution', icon: PieChart },
            { id: 'features', label: 'Feature Analysis', icon: BarChart3 },
            { id: 'correlation', label: 'Correlations', icon: TrendingUp },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveChart(tab.id as any)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeChart === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Distribution Chart */}
      {activeChart === 'distribution' && (
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Price Range Distribution</h3>
          <div className="space-y-4">
            {priceDistribution.map((item, index) => {
              const percentage = (item.count / sampleData.length * 100).toFixed(1);
              return (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-32 text-sm font-medium text-slate-700">{item.label}</div>
                  <div className="flex-1">
                    <div className="w-full bg-slate-200 rounded-full h-8 flex items-center overflow-hidden">
                      <div 
                        className={`${item.color} h-full flex items-center justify-end pr-3 text-white text-sm font-medium transition-all duration-1000 ease-out`}
                        style={{ width: `${percentage}%`, minWidth: percentage !== '0.0' ? '60px' : '0px' }}
                      >
                        {percentage}%
                      </div>
                    </div>
                  </div>
                  <div className="w-12 text-sm text-slate-600 text-right">{item.count}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Feature Analysis */}
      {activeChart === 'features' && (
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Average Feature Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'RAM (MB)', value: featureAverages.ram, color: 'from-blue-600 to-cyan-600', icon: '💾' },
              { label: 'Battery (mAh)', value: featureAverages.battery, color: 'from-green-600 to-emerald-600', icon: '🔋' },
              { label: 'Camera (MP)', value: featureAverages.camera, color: 'from-purple-600 to-pink-600', icon: '📷' },
              { label: 'Storage (GB)', value: featureAverages.storage, color: 'from-orange-600 to-red-600', icon: '💿' },
            ].map((feature, index) => (
              <div key={index} className="text-center p-6 border border-slate-200 rounded-xl hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <div className="text-3xl font-bold text-slate-900 mb-2">{feature.value.toLocaleString()}</div>
                <div className="text-sm text-slate-600">{feature.label}</div>
                <div className="mt-4">
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className={`h-2 rounded-full bg-gradient-to-r ${feature.color}`} style={{ width: '75%' }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Correlation Analysis */}
      {activeChart === 'correlation' && (
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Feature Correlations with Price</h3>
          <div className="space-y-4">
            {[
              { feature: 'RAM', correlation: 0.85, description: 'Strong positive correlation with price' },
              { feature: 'Battery Power', correlation: 0.72, description: 'High correlation with premium phones' },
              { feature: 'Screen Resolution', correlation: 0.68, description: 'Higher resolution indicates premium tier' },
              { feature: 'Internal Memory', correlation: 0.65, description: 'More storage typically means higher price' },
              { feature: 'Primary Camera', correlation: 0.58, description: 'Better cameras in expensive phones' },
              { feature: '4G Support', correlation: 0.45, description: 'Modern connectivity features' },
              { feature: 'Mobile Weight', correlation: -0.25, description: 'Premium phones tend to be lighter' },
            ].map((item, index) => {
              const isPositive = item.correlation > 0;
              const absCorrelation = Math.abs(item.correlation);
              const strengthColor = absCorrelation > 0.7 ? 'text-green-600' : absCorrelation > 0.5 ? 'text-yellow-600' : 'text-red-600';
              
              return (
                <div key={index} className="p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-slate-900">{item.feature}</h4>
                    <span className={`font-bold ${strengthColor}`}>
                      {isPositive ? '+' : ''}{item.correlation.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="flex-1 bg-slate-200 rounded-full h-3 overflow-hidden">
                      <div 
                        className={`h-full ${isPositive ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-red-500 to-rose-500'}`}
                        style={{ width: `${absCorrelation * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-slate-600 w-12">{Math.round(absCorrelation * 100)}%</span>
                  </div>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default DataVisualization;