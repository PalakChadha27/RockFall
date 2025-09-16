// components/Sidebar.jsx
const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'predictions', label: 'Predictions', icon: '🔮' },
    { id: 'alerts', label: 'Alerts', icon: '⚠️' },
    { id: 'upload', label: 'Upload Data', icon: '📤' },
    { id: 'results', label: 'Results', icon: '📈' },
    { id: 'assistant', label: 'AI Assistant', icon: '🤖' },
  ];

  return (
    <div className="w-64 bg-blue-900 text-white p-4">
      <h1 className="text-2xl font-bold mb-8">MineSafe</h1>
      
      <nav className="space-y-2">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
              activeTab === item.id ? 'bg-blue-700' : 'hover:bg-blue-800'
            }`}
            onClick={() => setActiveTab(item.id)}
          >
            <span className="mr-3 text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="mt-8 pt-6 border-t border-blue-700">
        <div className="px-4 py-3 bg-blue-800 rounded-lg">
          <p className="text-sm">Current Risk Level</p>
          <p className="font-bold text-red-300">High</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;