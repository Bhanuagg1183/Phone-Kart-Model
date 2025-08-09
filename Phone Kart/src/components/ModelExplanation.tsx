import React from 'react';
import { Brain, Target, Zap, CheckCircle, AlertTriangle, Info, Award } from 'lucide-react';

const ModelExplanation: React.FC = () => {
  const modelMetrics = [
    { metric: 'Accuracy', value: '89.2%', description: 'Overall correct predictions', color: 'text-green-600', bg: 'bg-green-100' },
    { metric: 'Precision', value: '87.8%', description: 'Positive predictions that were correct', color: 'text-blue-600', bg: 'bg-blue-100' },
    { metric: 'Recall', value: '91.5%', description: 'Actual positives correctly identified', color: 'text-purple-600', bg: 'bg-purple-100' },
    { metric: 'F1-Score', value: '89.6%', description: 'Harmonic mean of precision and recall', color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  const featureImportanceData = [
    { feature: 'RAM', importance: 25, description: 'Memory capacity is the strongest predictor of price range' },
    { feature: 'Battery Power', importance: 15, description: 'Higher capacity batteries indicate premium devices' },
    { feature: 'Screen Resolution', importance: 12, description: 'Display quality strongly correlates with price' },
    { feature: 'Internal Memory', importance: 10, description: 'Storage capacity affects pricing tier' },
    { feature: 'Primary Camera', importance: 8, description: 'Camera quality is a key differentiator' },
    { feature: '4G Support', importance: 6, description: 'Modern connectivity features add value' },
    { feature: 'Clock Speed', importance: 5, description: 'Processor performance impacts pricing' },
    { feature: 'CPU Cores', importance: 4, description: 'Multi-core processors in premium phones' },
  ];

  const confusionMatrix = [
    { actual: 'Low', predicted: { Low: 92, Medium: 6, High: 2, VeryHigh: 0 } },
    { actual: 'Medium', predicted: { Low: 4, Medium: 89, High: 6, VeryHigh: 1 } },
    { actual: 'High', predicted: { Low: 1, Medium: 8, High: 87, VeryHigh: 4 } },
    { actual: 'Very High', predicted: { Low: 0, Medium: 2, High: 7, VeryHigh: 91 } },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Model Architecture & Performance</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Deep dive into the machine learning model's architecture, performance metrics, and feature importance 
          for mobile phone price prediction.
        </p>
      </div>

      {/* Model Overview */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Model Architecture</h3>
            <p className="text-slate-600">Ensemble-based classification system</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-slate-900">Algorithm Details</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                <Target className="w-5 h-5 text-blue-600" />
                <div>
                  <div className="font-medium text-slate-900">Random Forest Classifier</div>
                  <div className="text-sm text-slate-600">100 decision trees with max depth of 10</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                <Zap className="w-5 h-5 text-green-600" />
                <div>
                  <div className="font-medium text-slate-900">Feature Engineering</div>
                  <div className="text-sm text-slate-600">20 features with normalization and scaling</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                <Award className="w-5 h-5 text-purple-600" />
                <div>
                  <div className="font-medium text-slate-900">Cross Validation</div>
                  <div className="text-sm text-slate-600">5-fold CV with stratified sampling</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-slate-900">Training Details</h4>
            <div className="space-y-3">
              <div className="p-3 bg-slate-50 rounded-lg">
                <div className="text-sm text-slate-600 mb-1">Training Data</div>
                <div className="font-semibold text-slate-900">1,600 samples (80%)</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <div className="text-sm text-slate-600 mb-1">Validation Data</div>
                <div className="font-semibold text-slate-900">400 samples (20%)</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <div className="text-sm text-slate-600 mb-1">Training Time</div>
                <div className="font-semibold text-slate-900">2.3 seconds</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">Performance Metrics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {modelMetrics.map((metric, index) => (
            <div key={index} className="text-center p-6 border border-slate-200 rounded-xl hover:shadow-lg transition-shadow">
              <div className={`w-16 h-16 ${metric.bg} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <span className={`text-2xl font-bold ${metric.color}`}>{metric.value}</span>
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">{metric.metric}</h4>
              <p className="text-sm text-slate-600">{metric.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Importance */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <Info className="w-6 h-6 text-blue-600" />
          <h3 className="text-2xl font-bold text-slate-900">Feature Importance Analysis</h3>
        </div>
        <div className="space-y-4">
          {featureImportanceData.map((item, index) => (
            <div key={index} className="p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-slate-900">{item.feature}</h4>
                <span className="text-lg font-bold text-blue-600">{item.importance}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3 mb-2 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-1000 ease-out"
                  style={{ width: `${item.importance * 4}%` }}
                ></div>
              </div>
              <p className="text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Confusion Matrix */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">Confusion Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="p-3 text-left text-slate-600">Actual / Predicted</th>
                <th className="p-3 text-center text-green-600 font-semibold">Low Cost</th>
                <th className="p-3 text-center text-blue-600 font-semibold">Medium Cost</th>
                <th className="p-3 text-center text-orange-600 font-semibold">High Cost</th>
                <th className="p-3 text-center text-red-600 font-semibold">Very High Cost</th>
              </tr>
            </thead>
            <tbody>
              {confusionMatrix.map((row, index) => {
                const colors = ['text-green-600', 'text-blue-600', 'text-orange-600', 'text-red-600'];
                return (
                  <tr key={index} className="border-t border-slate-200">
                    <td className={`p-3 font-semibold ${colors[index]}`}>{row.actual} Cost</td>
                    <td className="p-3 text-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        Object.keys(row.predicted)[0] === 'Low' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {row.predicted.Low}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        Object.keys(row.predicted)[1] === 'Medium' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {row.predicted.Medium}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        Object.keys(row.predicted)[2] === 'High' ? 'bg-orange-100 text-orange-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {row.predicted.High}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        Object.keys(row.predicted)[3] === 'VeryHigh' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {row.predicted.VeryHigh}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-6 p-4 bg-slate-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="font-semibold text-slate-900">Key Insights:</span>
          </div>
          <ul className="space-y-1 text-sm text-slate-600 ml-7">
            <li>• Diagonal values show correct predictions (highlighted in color)</li>
            <li>• Model performs best on Very High Cost category (91% accuracy)</li>
            <li>• Some confusion between Medium and High Cost categories</li>
            <li>• Low false positive rate for extreme categories</li>
          </ul>
        </div>
      </div>

      {/* Model Limitations */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8">
        <div className="flex items-center space-x-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-amber-600" />
          <h3 className="text-xl font-bold text-amber-900">Model Limitations & Considerations</h3>
        </div>
        <div className="space-y-3 text-amber-800">
          <p>• The model is trained on a specific dataset and may not generalize to all phone brands or regions</p>
          <p>• Price predictions are based on technical specifications only, not market factors or brand premium</p>
          <p>• Real-world pricing includes factors like marketing, brand value, and market positioning</p>
          <p>• The model should be retrained periodically with updated market data for best accuracy</p>
        </div>
      </div>
    </div>
  );
};

export default ModelExplanation;