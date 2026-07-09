import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, MoreHorizontal, Trash2 } from 'lucide-react';

const QA_DATABASE: Record<string, string> = {
  "festivals": "Maharashtra has beautiful festivals like Gudi Padwa, Ganesh Chaturthi, Diwali, and Makar Sankranti. You can explore them on our Festivals page!",
  "forts": "Famous forts include Raigad, Sinhagad, Pratapgad, and Shivneri. Chhatrapati Shivaji Maharaj built an incredible naval and land fort empire.",
  "food": "Oh, Maharashtrian food is amazing! You should try Puran Poli, Modak, Misal Pav, and Bharli Vangi.",
  "history": "Maharashtra is known for the great Maratha Empire founded by Chhatrapati Shivaji Maharaj in the 17th century.",
  "hello": "नमस्कार! How can I help you today? Ask me about Marathi culture, food, or history.",
  "hi": "नमस्कार! How can I help you today? Ask me about Marathi culture, food, or history."
};

const DEFAULT_REPLY = "I'm still learning! Right now, I can tell you about our festivals, heritage forts, foods, and history. Feel free to explore our site for more!";

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{sender: 'user' | 'bot', text: string}[]>([
    { sender: 'bot', text: "नमस्कार! 👋 How's your day going? What can I help you with today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setInput('');
    setIsTyping(true);

    // Minimum delay to prevent flickering of typing animation
    const minTypingDelay = new Promise(resolve => setTimeout(resolve, 800));

    try {
      // Attempt backend API call with history using dynamic hostname
      const backendUrl = `http://${window.location.hostname}:5000/api/chatbot`;
      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: messages.slice(-5) })
      });

      if (!response.ok) {
        throw new Error('Backend response error');
      }

      const data = await response.json();
      await minTypingDelay;

      setMessages(prev => [...prev, { sender: 'bot', text: data.response }]);
    } catch (error) {
      console.warn("Backend chat bot failed. Falling back to local database.", error);
      
      // Local fallback logic
      const lowerText = text.toLowerCase();
      let reply = DEFAULT_REPLY;

      for (const [key, value] of Object.entries(QA_DATABASE)) {
        if (lowerText.includes(key)) {
          reply = value;
          break;
        }
      }

      await minTypingDelay;
      setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    } finally {
      setIsTyping(false);
    }
  };

  const suggestions = [
    "Tell me about festivals",
    "Show heritage forts",
    "Marathi recipes",
    "Maratha history"
  ];

  return (
    <>
      {/* Fab Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="chatbot-fab"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: 'var(--primary)',
          color: 'white',
          border: 'none',
          boxShadow: '0 10px 25px rgba(232, 82, 10, 0.45)',
          cursor: 'pointer',
          zIndex: 50,
          display: isOpen ? 'none' : 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transition: 'transform 0.3s'
        }}
      >
        <MessageCircle size={30} />
      </button>

      {/* Chat Panel */}
      <div className={`chatbot-panel glass-panel ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div style={{ backgroundColor: 'var(--primary)', padding: '15px', display: 'flex', justifyContent: 'space-between', color: 'white', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '1.2rem' }}>🚩</span>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 'bold' }}>संस्कृती Connect Bot</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button 
              onClick={() => setMessages([{ sender: 'bot', text: "नमस्कार! 👋 How's your day going? What can I help you with today?" }])} 
              title="Clear Chat" 
              style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', opacity: 0.8, display: 'flex', alignItems: 'center', padding: 0 }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}
            >
              <Trash2 size={18} />
            </button>
            <button 
              onClick={() => setIsOpen(false)} 
              style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 0 }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, padding: '15px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{
              alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              backgroundColor: msg.sender === 'user' ? 'var(--primary)' : 'var(--glass-bg)',
              color: msg.sender === 'user' ? 'white' : 'var(--text-color)',
              padding: '10px 15px',
              borderRadius: '15px',
              borderBottomRightRadius: msg.sender === 'user' ? '0' : '15px',
              borderBottomLeftRadius: msg.sender === 'bot' ? '0' : '15px',
              maxWidth: '80%',
              boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
              fontSize: '0.9rem',
              whiteSpace: 'pre-line'
            }}>
              {msg.text}
            </div>
          ))}
          {isTyping && (
            <div style={{ alignSelf: 'flex-start', backgroundColor: 'var(--glass-bg)', padding: '10px 15px', borderRadius: '15px', borderBottomLeftRadius: '0' }}>
              <MoreHorizontal className="typing-animation" size={20} color="var(--primary)" />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {messages.length === 1 && (
          <div style={{ padding: '0 15px 10px', display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            {suggestions.map(s => (
              <button 
                key={s} 
                onClick={() => handleSend(s)}
                style={{
                  fontSize: '0.75rem',
                  padding: '5px 10px',
                  borderRadius: '15px',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--primary)',
                  color: 'var(--primary)',
                  cursor: 'pointer'
                }}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div style={{ padding: '15px', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '10px' }}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend(input)}
            placeholder="Type a message..."
            style={{
              flex: 1,
              padding: '10px 15px',
              borderRadius: '20px',
              border: '1px solid var(--glass-border)',
              backgroundColor: 'var(--glass-bg)',
              color: 'var(--text-color)',
              outline: 'none'
            }}
          />
          <button 
            onClick={() => handleSend(input)}
            style={{
              background: 'var(--primary)',
              color: 'white',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer'
            }}
          >
            <Send size={18} style={{ marginLeft: '3px' }}/>
          </button>
        </div>
      </div>
      
      <style>{`
        .chatbot-fab:hover {
          transform: scale(1.1);
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .typing-animation {
          animation: bounce 1s infinite;
        }
        .chatbot-panel {
          position: fixed;
          bottom: -600px;
          right: 24px;
          width: 350px;
          height: 500px;
          border-radius: 15px;
          display: flex;
          flex-direction: column;
          z-index: 50;
          transition: bottom 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          overflow: hidden;
          background-color: var(--bg-color);
          border: 1px solid var(--glass-border);
        }
        .chatbot-panel.open {
          bottom: 24px;
        }
        @media (max-width: 480px) {
          .chatbot-panel {
            width: 100% !important;
            height: 100% !important;
            bottom: -100% !important;
            right: 0 !important;
            border-radius: 0 !important;
          }
          .chatbot-panel.open {
            bottom: 0 !important;
          }
        }
      `}</style>
    </>
  );
};

export default Chatbot;
