// components/Predictions.jsx
import { useState } from 'react';

const Predictions = () => {
  const [riskTimeframe, setRiskTimeframe] = useState('1 Week');
  
  const recentPredictions = [
    { id: 1, risk: 'Critical Risk', value: 68.5 },
    { id: 2, risk: 'Critical Risk', value: 50.0 },
    { id: 3, risk: 'High Risk', value: 67.7 },
    { id: 4, risk: 'Critical Risk', value: 70.1 },
    { id: 5, risk: 'Critical Risk', value: 69.9 },
  ];

  const mitigationActions = [
    "Implement immediate slope stabilization measures in North Slope, East Wall.",
    "Restrict access to critical risk zones during operational hours.",
    "Conduct detailed geotechnical investigation in high-risk areas.",
    "Provide additional training on rockfall hazards and safety procedures."
  ];

  const zoneAnalysis = [
    { zone: 'North Slope', risk: 'Critical Risk', confidence: 50 },
    { zone: 'East Wall', risk: 'Critical Risk', confidence: 60 },
    { zone: 'Central Pit', risk: 'Critical Risk', confidence: 54 },
    { zone: 'South Slope', risk: 'Critical Risk', confidence: 62 },
    { zone: 'West Wall', risk: 'Low Risk', confidence: 74 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Rockfall Predictions</h1>
        <p className="text-gray-600 mb-6">Analyze trends and future predictions using interactive charts and graphs</p>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-800">Risk Distribution</h3>
            <div className="flex space-x-2">
              {['1 Week', '1 Month', '3 Months'].map(timeframe => (
                <button
                  key={timeframe}
                  className={`px-3 py-1 rounded ${riskTimeframe === timeframe ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                  onClick={() => setRiskTimeframe(timeframe)}
                >
                  {timeframe}
                </button>
              ))}
            </div>
          </div>
          
          <div className="mb-6">
            <h4 className="text-lg font-medium text-gray-800 mb-2">Current Predictions</h4>
            <div className="bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded-lg">
              <span className="font-bold">95% High Risk</span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead>
                <tr className="bg-gray-200">
                  <th className="px-4 py-2">Mon</th>
                  <th className="px-4 py-2">Tue</th>
                  <th className="px-4 py-2">Wed</th>
                  <th className="px-4 py-2">Thu</th>
                  <th className="px-4 py-2">Fri</th>
                  <th className="px-4 py-2">Sat</th>
                  <th className="px-4 py-2">Sun</th>
                  <th className="px-4 py-2">Low</th>
                  <th className="px-4 py-2">Medium</th>
                  <th className="px-4 py-2">High</th>
                  <th className="px-4 py-2">Critical</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-4 py-2 text-center">0</td>
                  <td className="border px-4 py-2 text-center">0</td>
                  <td className="border px-4 py-2 text-center">1</td>
                  <td className="border px-4 py-2 text-center">4</td>
                  <td className="border px-4 py-2 text-center">-</td>
                  <td className="border px-4 py-2 text-center">-</td>
                  <td className="border px-4 py-2 text-center">-</td>
                  <td className="border px-4 py-2 text-center">-</td>
                  <td className="border px-4 py-2 text-center">-</td>
                  <td className="border px-4 py-2 text-center">-</td>
                  <td className="border px-4 py-2 text-center">-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Predictions</h3>
          <div className="space-y-4">
            {recentPredictions.map(prediction => (
              <div key={prediction.id} className="flex justify-between items-center p-3 border rounded-lg">
                <div>
                  <span className="font-medium">Prediction {prediction.id}</span>
                  <p className={`font-bold ${
                    prediction.risk.includes('Critical') ? 'text-red-600' : 
                    prediction.risk.includes('High') ? 'text-orange-600' : 'text-yellow-600'
                  }`}>
                    {prediction.risk}
                  </p>
                </div>
                <span className="text-xl font-bold">{prediction.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div>
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Model-Based Mitigation Actions</h3>
          <ul className="list-disc pl-5 space-y-2">
            {mitigationActions.map((action, index) => (
              <li key={index} className="text-gray-700">{action}</li>
            ))}
          </ul>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Zone Risk Analysis</h3>
          <div className="space-y-4">
            {zoneAnalysis.map((zone, index) => (
              <div key={index} className="p-3 border rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{zone.zone}</span>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    zone.risk.includes('Critical') ? 'bg-red-100 text-red-800' : 
                    zone.risk.includes('Low') ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {zone.risk}
                  </span>
                </div>
                <div className="mt-2 text-sm text-gray-600">
                  {zone.confidence}% confidence
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Predictions;