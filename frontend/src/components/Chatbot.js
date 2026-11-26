import { useState, useRef, useEffect } from 'react';

function Chatbot({ analysisData, role, company }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hi! 👋 I'm your AI Career Assistant. I've analyzed your resume for **${role}** role. Ask me anything about your results, interview prep, or career advice!`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null); // Ref to scroll to the latest message

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);  

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input,
          analysis_data: analysisData,
          role: role,
          company: company // You can send additional context if needed
        })
      });

      const data = await response.json();
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response 
      }]);

    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '❌ Something went wrong. Please try again!'
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickQuestions = [
    "How to improve my resume?",
    "What skills should I learn first?",
    "How to prepare for interview?",
    "What salary should I expect?", // You can customize these questions based on common user queries
  ];

  return ( 
    <div className="fixed bottom-6 right-6 z-50">

      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-96 h-[500px] bg-gray-900 rounded-2xl border 
          border-gray-700 flex flex-col shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 
            border-b border-gray-700 bg-gray-800 rounded-t-2xl">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"/>
              <span className="text-white font-bold text-sm">
                AI Career Assistant
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white text-lg"> 
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm
                  ${msg.role === 'user'
                    ? 'bg-cyan-500 text-black font-medium'
                    : 'bg-gray-800 text-gray-200'
                  }`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-800 px-4 py-2 rounded-2xl text-sm text-gray-400">
                  ⏳ Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {quickQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => setInput(q)}
                  className="text-xs bg-gray-800 hover:bg-gray-700 text-cyan-400
                    border border-gray-700 px-3 py-1 rounded-full transition-all">
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-gray-700 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask anything about your resume..."
              className="flex-1 bg-gray-800 border border-gray-700 rounded-xl
                px-3 py-2 text-white text-sm placeholder-gray-500
                focus:outline-none focus:border-cyan-500"
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold
                px-4 py-2 rounded-xl transition-all disabled:opacity-50">
              ➤
            </button>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-cyan-500 hover:bg-cyan-400 text-black
          rounded-full shadow-lg flex items-center justify-center
          text-2xl transition-all duration-200 hover:scale-110">
        {isOpen ? '✕' : '🤖'}
      </button>

    </div>
  );
}

export default Chatbot;