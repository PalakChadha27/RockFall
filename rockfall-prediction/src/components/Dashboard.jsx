// components/Dashboard.jsx
import { useState, useEffect } from 'react';

const Dashboard = () => {
  const [riskLevel, setRiskLevel] = useState('High');
  const [alerts, setAlerts] = useState({
    active: 0,
    highPriority: 2
  });
  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: 'prediction',
      title: 'New prediction completed',
      description: 'Zone analysis for Sector B',
      time: '10 minutes ago',
      icon: '⚡'
    },
    {
      id: 2,
      type: 'warning',
      title: 'Moderate risk detected',
      description: 'Slope movement in Zone 3',
      time: '48 minutes ago',
      icon: '⚠️'
    },
    {
      id: 3,
      type: 'success',
      title: 'System check completed',
      description: 'All sensors functioning normally',
      time: '1 hour ago',
      icon: '✅'
    }
  ]);

  const getRiskColor = (level) => {
    switch (level.toLowerCase()) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getRiskTextColor = (level) => {
    switch (level.toLowerCase()) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-yellow-500';
      case 'low': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard Overview</h1>
        <p className="text-gray-600 mt-2">Monitor your rockfall prediction system in real-time</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-blue-500">
          <div className="flex justify-between items-center">
            <h3 className="text-gray-500 text-sm font-medium">Predictions Today</h3>
            <div className="p-2 bg-blue-100 rounded-lg">
              <span className="text-blue-600 text-xl">📊</span>
            </div>
          </div>
          <p className="text-2xl font-bold mt-3">12</p>
          <p className="text-green-500 text-xs mt-1">+2 from yesterday</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-green-500">
          <div className="flex justify-between items-center">
            <h3 className="text-gray-500 text-sm font-medium">Stable Zones</h3>
            <div className="p-2 bg-green-100 rounded-lg">
              <span className="text-green-600 text-xl">✅</span>
            </div>
          </div>
          <p className="text-2xl font-bold mt-3">8/10</p>
          <p className="text-gray-500 text-xs mt-1">80% stability rate</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-red-500">
          <div className="flex justify-between items-center">
            <h3 className="text-gray-500 text-sm font-medium">High Risk Areas</h3>
            <div className="p-2 bg-red-100 rounded-lg">
              <span className="text-red-600 text-xl">⚠️</span>
            </div>
          </div>
          <p className="text-2xl font-bold mt-3">2</p>
          <p className="text-red-500 text-xs mt-1">Needs immediate attention</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-purple-500">
          <div className="flex justify-between items-center">
            <h3 className="text-gray-500 text-sm font-medium">Data Processed</h3>
            <div className="p-2 bg-purple-100 rounded-lg">
              <span className="text-purple-600 text-xl">💾</span>
            </div>
          </div>
          <p className="text-2xl font-bold mt-3">3.2GB</p>
          <p className="text-gray-500 text-xs mt-1">Today</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content - 2/3 width */}
        <div className="lg:col-span-2 space-y-6">
          {/* Risk Level Card */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-800">Current Risk Level</h3>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskTextColor(riskLevel)} bg-opacity-20 ${getRiskColor(riskLevel)} bg-opacity-20`}>
                {riskLevel}
              </span>
            </div>
            
            <div className="flex items-center mb-6">
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${getRiskColor(riskLevel)}`} 
                  style={{ width: riskLevel === 'High' ? '85%' : riskLevel === 'Medium' ? '50%' : '15%' }}
                ></div>
              </div>
            </div>
            
            <div className="flex justify-between text-xs text-gray-500">
              <span>Low</span>
              <span>Medium</span>
              <span>High</span>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">
                <span className="font-medium">Recommendation:</span> {riskLevel === 'High' 
                  ? 'Initiate safety protocols and evacuate high-risk zones immediately.' 
                  : riskLevel === 'Medium' 
                  ? 'Increase monitoring frequency and restrict access to affected areas.' 
                  : 'Continue regular monitoring operations.'}
              </p>
            </div>
          </div>
          
          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-800">Recent Activity</h3>
              <button className="text-blue-600 text-sm font-medium">View All</button>
            </div>
            
            <div className="space-y-4">
              {recentActivity.map(activity => (
                <div key={activity.id} className="flex items-start p-4 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className={`p-2 rounded-lg mr-4 ${
                    activity.type === 'prediction' ? 'bg-blue-100' : 
                    activity.type === 'warning' ? 'bg-yellow-100' : 
                    'bg-green-100'
                  }`}>
                    <span className="text-lg">{activity.icon}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{activity.title}</p>
                    <p className="text-sm text-gray-600">{activity.description}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Sidebar - 1/3 width */}
        <div className="space-y-6">
          {/* Active Alerts */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-800">Active Alerts</h3>
              <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                {alerts.highPriority} urgent
              </span>
            </div>
            
            <div className="text-center py-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                <span className="text-2xl font-bold text-red-600">{alerts.active}</span>
              </div>
              <p className="text-gray-600">active alerts</p>
              <p className="text-red-600 text-sm mt-2">{alerts.highPriority} require immediate attention</p>
            </div>
            
            <button className="w-full mt-4 py-2 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg flex items-center justify-center transition-colors">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Review All Alerts
            </button>
          </div>
          
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Quick Actions</h3>
            
            <div className="space-y-3">
              <button className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Run Prediction
              </button>
              
              <button className="w-full py-3 px-4 bg-gray-600 hover:bg-gray-700 text-white rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                Upload Data
              </button>
              
              <button className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                View Alerts
              </button>

              <button className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                AI Assistant
              </button>
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">System Status</h3>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Prediction Engine</span>
                <span className="ml-auto text-sm text-gray-500">Online</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Data Processing</span>
                <span className="ml-auto text-sm text-gray-500">Online</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Sensor Network</span>
                <span className="ml-auto text-sm text-gray-500">24/25 Active</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3"></div>
                <span className="text-gray-700">API Connections</span>
                <span className="ml-auto text-sm text-gray-500">Limited</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;