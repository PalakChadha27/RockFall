// App.jsx
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Predictions from './components/Predictions';
import Alerts from './components/Alerts';
import UploadData from './components/UploadData';
import Results from './components/Results';
import AIAssistant from './components/AIAssistant';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'predictions': return <Predictions />;
      case 'alerts': return <Alerts />;
      case 'upload': return <UploadData />;
      case 'results': return <Results />;
      case 'assistant': return <AIAssistant />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-6 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;