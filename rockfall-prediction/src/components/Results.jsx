import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Results = () => {
  // Sample data for charts
  const performanceData = [
    { month: 'Jan', accuracy: 88, predictions: 120 },
    { month: 'Feb', accuracy: 90, predictions: 145 },
    { month: 'Mar', accuracy: 92, predictions: 160 },
    { month: 'Apr', accuracy: 91, predictions: 155 },
    { month: 'May', accuracy: 93, predictions: 170 },
    { month: 'Jun', accuracy: 94, predictions: 190 },
    { month: 'Jul', accuracy: 94.7, predictions: 210 },
  ];

  // Accuracy chart data
  const accuracyChartData = {
    labels: performanceData.map(data => data.month),
    datasets: [
      {
        label: 'Accuracy (%)',
        data: performanceData.map(data => data.accuracy),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        tension: 0.1,
      },
    ],
  };

  // Predictions chart data
  const predictionsChartData = {
    labels: performanceData.map(data => data.month),
    datasets: [
      {
        label: 'Predictions',
        data: performanceData.map(data => data.predictions),
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 1,
      },
    ],
  };

  // Risk distribution chart data
  const riskDistributionData = {
    labels: ['Critical', 'High', 'Moderate', 'Low'],
    datasets: [
      {
        label: 'Risk Distribution',
        data: [12, 23, 35, 30],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(249, 115, 22, 0.8)',
          'rgba(234, 179, 8, 0.8)',
          'rgba(34, 197, 94, 0.8)',
        ],
        borderColor: [
          'rgb(239, 68, 68)',
          'rgb(249, 115, 22)',
          'rgb(234, 179, 8)',
          'rgb(34, 197, 94)',
        ],
        borderWidth: 1,
      },
    ],
  };

  // Chart options
  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Model Accuracy Over Time',
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 80,
        max: 100,
        title: {
          display: true,
          text: 'Accuracy (%)'
        }
      },
    },
  };

  const barChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Prediction Volume',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Number of Predictions'
        }
      },
    },
  };

  const doughnutChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Risk Distribution',
      },
    },
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Results</h1>
      <p className="text-gray-600 mb-6">View and analyze prediction results and historical data</p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Prediction History</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">North Slope Analysis</p>
                <p className="text-sm text-gray-500">Completed 2 hours ago</p>
              </div>
              <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">Critical Risk</span>
            </div>
            
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">East Wall Assessment</p>
                <p className="text-sm text-gray-500">Completed 1 day ago</p>
              </div>
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">Moderate Risk</span>
            </div>
            
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">Full Site Scan</p>
                <p className="text-sm text-gray-500">Completed 3 days ago</p>
              </div>
              <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">Critical Risk</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Model Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Accuracy</span>
              <span className="font-medium">94.7%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Precision</span>
              <span className="font-medium">92.3%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Recall</span>
              <span className="font-medium">96.1%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">F1 Score</span>
              <span className="font-medium">94.2%</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-gray-200">
              <span className="text-gray-600">Total Predictions</span>
              <span className="font-medium">1,247</span>
            </div>
          </div>

          {/* Risk Distribution Chart */}
          <div className="mt-6">
            <Doughnut data={riskDistributionData} options={doughnutChartOptions} />
          </div>
        </div>
      </div>

      {/* Graph Section */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Accuracy Trend Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Accuracy Trends</h3>
          <Line data={accuracyChartData} options={lineChartOptions} />
          <p className="text-sm text-gray-500 mt-4">
            Shows the improvement in model accuracy over the past 7 months. 
            Accuracy has increased from 88% to 94.7%.
          </p>
        </div>
        
        {/* Prediction Volume Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Prediction Volume</h3>
          <Bar data={predictionsChartData} options={barChartOptions} />
          <p className="text-sm text-gray-500 mt-4">
            Shows the number of predictions made each month. 
            Volume has increased from 120 to 210 predictions per month.
          </p>
        </div>
      </div>

      {/* Current Risk Level */}
      <div className="mt-6 bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Current Risk Level</h3>
        <div className="flex items-center">
          <div className="flex-shrink-0 h-16 w-16 bg-red-100 rounded-full flex items-center justify-center mr-4">
            <span className="text-xl font-bold text-red-600">High</span>
          </div>
          <div>
            <p className="text-gray-600">Overall site risk assessment based on recent predictions</p>
            <p className="text-sm text-red-600 mt-1">Recommendation: Increase monitoring frequency and review safety protocols</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;