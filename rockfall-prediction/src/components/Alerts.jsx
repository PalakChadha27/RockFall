// components/Alerts.jsx
import { useState } from 'react';

const Alerts = () => {
  const [notificationMethod, setNotificationMethod] = useState('Email & SMS');
  const [severityThreshold, setSeverityThreshold] = useState('High Risk or Higher');

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Alerts Log</h1>
      <p className="text-gray-600 mb-6">Review and manage all alerts triggered by the rockfall prediction system</p>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-800">Q Search alerts</h3>
              <div className="flex space-x-2 text-sm text-gray-500">
                <span>Date</span>
                <span>Type</span>
              </div>
            </div>
            
            <div className="border-t pt-4">
              <div className="text-gray-500 mb-2">TIMESTAMP</div>
              <div className="font-medium mb-1">EVENT DESCRIPTION</div>
              <div className="text-sm text-gray-600">SUGGESTED ACTION PLAN</div>
            </div>
            
            <div className="text-center py-10 text-gray-500">
              No alerts for your location.
            </div>
          </div>
        </div>
        
        <div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Notification Preferences</h3>
            
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Notification Method</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={notificationMethod}
                onChange={(e) => setNotificationMethod(e.target.value)}
              >
                <option>Email Only</option>
                <option>SMS Only</option>
                <option>Email & SMS</option>
                <option>Push Notifications</option>
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">Severity Threshold</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={severityThreshold}
                onChange={(e) => setSeverityThreshold(e.target.value)}
              >
                <option>All Alerts</option>
                <option>Moderate Risk or Higher</option>
                <option>High Risk or Higher</option>
                <option>Critical Risk Only</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;