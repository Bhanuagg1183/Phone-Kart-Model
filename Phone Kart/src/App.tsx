import React, { useState } from 'react';
import { Smartphone, Brain, BarChart3, Info } from 'lucide-react';
import PredictionForm from './components/PredictionForm';
import PredictionResult from './components/PredictionResult';
import DataVisualization from './components/DataVisualization';
import ModelExplanation from './components/ModelExplanation';
import { PhoneSpecs, PredictionResult as PredictionResultType } from './types/types';
import { predictPrice } from './utils/mlModel';

function App() {
  const [activeTab, setActiveTab] = useState<'predict' | 'visualize' | 'explain'>('predict');
  const [prediction, setPrediction] = useState<PredictionResultType | null>(null);
  const [phoneSpecs, setPhoneSpecs] = useState<PhoneSpecs | null>(null);

  const handlePrediction = (specs: PhoneSpecs) => {
    const result = predictPrice(specs);
    setPrediction(result);
    setPhoneSpecs(specs);
  };

  const tabs = [
    { id: 'predict', label: 'Predict Price', icon: Smartphone },
    { id: 'visualize', label: 'Data Analysis', icon: BarChart3 },
    { id: 'explain', label: 'Model Insights', icon: Info },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Mobile Price Predictor</h1>
              <p className="text-slate-600 mt-1">AI-powered smartphone pricing classification system</p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <nav className="flex space-x-1 bg-white rounded-xl p-2 shadow-md border border-slate-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'predict' && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <PredictionForm onPredict={handlePrediction} />
            </div>
            <div className="space-y-6">
              {prediction && phoneSpecs && (
                <PredictionResult prediction={prediction} phoneSpecs={phoneSpecs} />
              )}
              {!prediction && (
                <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Smartphone className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Ready to Predict</h3>
                  <p className="text-slate-600">
                    Enter your phone specifications on the left to get an AI-powered price prediction
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'visualize' && <DataVisualization />}
        {activeTab === 'explain' && <ModelExplanation />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center text-slate-600">
            <p>© 2025 Mobile Price Predictor. Built with React, TypeScript & Machine Learning.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;