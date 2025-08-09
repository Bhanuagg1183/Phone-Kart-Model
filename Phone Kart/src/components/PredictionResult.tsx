import React from 'react';
import { Target, TrendingUp, Brain, Star, CheckCircle, AlertCircle } from 'lucide-react';
import { PredictionResult as PredictionResultType, PhoneSpecs } from '../types/types';

interface PredictionResultProps {
  prediction: PredictionResultType;
  phoneSpecs: PhoneSpecs;
}

const PredictionResult: React.FC<PredictionResultProps> = ({ prediction, phoneSpecs }) => {
  const priceColors = [
    { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200', gradient: 'from-green-600 to-emerald-600' },
    { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200', gradient: 'from-blue-600 to-cyan-600' },
    { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200', gradient: 'from-orange-600 to-red-500' },
    { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200', gradient: 'from-red-600 to-rose-600' },
  ];

  const colorScheme = priceColors[prediction.priceRange];

  const confidenceLevel = prediction.confidence >= 80 ? 'high' : prediction.confidence >= 60 ? 'medium' : 'low';
  const confidenceIcon = confidenceLevel === 'high' ? CheckCircle : confidenceLevel === 'medium' ? Star : AlertCircle;
  const ConfidenceIcon = confidenceIcon;

  return (
    <div className="space-y-6">
      {/* Main Prediction Result */}
      <div className={`rounded-2xl shadow-lg border-2 ${colorScheme.border} p-8 bg-white`}>
        <div className="text-center space-y-4">
          <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${colorScheme.gradient} rounded-full mb-4`}>
            <Target className="w-8 h-8 text-white" />
          </div>
          
          <div>
            <h3 className="text-3xl font-bold text-slate-900 mb-2">{prediction.priceLabel}</h3>
            <p className={`text-xl font-semibold ${colorScheme.text} mb-4`}>{prediction.estimatedPrice}</p>
          </div>

          <div className="flex items-center justify-center space-x-2">
            <ConfidenceIcon className={`w-5 h-5 ${confidenceLevel === 'high' ? 'text-green-600' : confidenceLevel === 'medium' ? 'text-yellow-600' : 'text-red-600'}`} />
            <span className="text-slate-600">Confidence: </span>
            <span className="font-semibold text-slate-900">{prediction.confidence}%</span>
          </div>
        </div>
      </div>

      {/* Feature Importance */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Feature Importance</h3>
            <p className="text-slate-600">Key factors influencing the price prediction</p>
          </div>
        </div>

        <div className="space-y-4">
          {prediction.featureImportance.map((feature, index) => {
            const impactColor = feature.impact === 'positive' ? 'text-green-600' : feature.impact === 'negative' ? 'text-red-600' : 'text-slate-600';
            const impactBg = feature.impact === 'positive' ? 'bg-green-100' : feature.impact === 'negative' ? 'bg-red-100' : 'bg-slate-100';
            
            return (
              <div key={index} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full ${impactBg} flex items-center justify-center text-xs font-bold ${impactColor}`}>
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{feature.feature}</h4>
                    <p className="text-sm text-slate-600">Value: {typeof feature.value === 'boolean' ? (feature.value ? 'Yes' : 'No') : feature.value}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="w-24 bg-slate-200 rounded-full h-2 mb-1">
                    <div 
                      className={`h-2 rounded-full bg-gradient-to-r ${colorScheme.gradient}`}
                      style={{ width: `${feature.importance * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-slate-600">{Math.round(feature.importance * 100)}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Model Explanation */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <div className="flex items-center space-x-3 mb-4">
          <TrendingUp className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-bold text-slate-900">AI Model Explanation</h3>
        </div>
        <p className="text-slate-700 leading-relaxed">{prediction.explanation}</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-1">{phoneSpecs.ram / 1024}GB</div>
          <div className="text-sm text-slate-600">RAM</div>
        </div>
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4 text-center">
          <div className="text-2xl font-bold text-green-600 mb-1">{phoneSpecs.battery_power}</div>
          <div className="text-sm text-slate-600">mAh Battery</div>
        </div>
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-1">{phoneSpecs.pc}MP</div>
          <div className="text-sm text-slate-600">Main Camera</div>
        </div>
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4 text-center">
          <div className="text-2xl font-bold text-orange-600 mb-1">{phoneSpecs.int_memory}GB</div>
          <div className="text-sm text-slate-600">Storage</div>
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;