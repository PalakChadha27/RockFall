// components/AIAssistant.jsx
import { useState } from 'react';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hello! I'm your MineSafe assistant. Ask me about safety checks or type your PIN for local risk." }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (inputMessage.trim() === '') return;
    
    // Add user message
    setMessages([...messages, { sender: 'user', text: inputMessage }]);
    
    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        sender: 'bot', 
        text: "I'm here to help with mining safety. Try asking about safety, alerts, or predictions!" 
      }]);
    }, 1000);
    
    setInputMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Chatbot</h1>
      <p className="text-gray-600 mb-6">Get assistance with safety procedures and risk assessments</p>
      
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="ml-2 font-medium">MineSafe Assistant</span>
          </div>
        </div>
        
        <div className="p-4 h-96 overflow-y-auto">
          {messages.map((message, index) => (
            <div key={index} className={`flex mb-4 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.sender === 'user' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 text-gray-800'
              }`}>
                {message.text}
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 border-t">
          <div className="flex">
            <input
              type="text"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Type a message..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700"
              onClick={handleSendMessage}
            >
              Send
            </button>
          </div>
        </div>
      </div>
      
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="p-3 bg-gray-100 rounded-lg text-center hover:bg-gray-200">
          <span className="font-medium">Dashboard</span>
        </button>
        <button className="p-3 bg-gray-100 rounded-lg text-center hover:bg-gray-200">
          <span className="font-medium">Predictions</span>
        </button>
        <button className="p-3 bg-gray-100 rounded-lg text-center hover:bg-gray-200">
          <span className="font-medium">Alerts</span>
        </button>
        <button className="p-3 bg-gray-100 rounded-lg text-center hover:bg-gray-200">
          <span className="font-medium">Upload Data</span>
        </button>
        <button className="p-3 bg-gray-100 rounded-lg text-center hover:bg-gray-200">
          <span className="font-medium">Results</span>
        </button>
        <button className="p-3 bg-gray-100 rounded-lg text-center hover:bg-gray-200">
          <span className="font-medium">AI Assistant</span>
        </button>
      </div>
    </div>
  );
};

export default AIAssistant;