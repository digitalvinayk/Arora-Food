import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';
import { PHONE_NUMBERS } from '../constants';

interface BookingAgentProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingAgent: React.FC<BookingAgentProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Namaste! Welcome to Arora's Assistant. How can I help you today?",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
        scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (text: string = inputText) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      const responseText = await sendMessageToGemini(history, userMsg.text);

      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
        console.error("Chat error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleActionClick = (action: string) => {
      if (action === "Call Directly") {
        setMessages(prev => [...prev, {
            id: Date.now().toString(),
            role: 'model',
            text: `You can reach us at: ${PHONE_NUMBERS.join(', ')}`,
            timestamp: new Date()
        }]);
        return;
      }
      handleSend(action);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end pointer-events-none p-0 sm:p-6">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto transition-opacity" onClick={onClose}></div>

      {/* Chat Window */}
      <div className="pointer-events-auto w-full sm:w-[400px] h-[85vh] sm:h-[600px] bg-slate-900 border border-slate-700 rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in z-50 relative ring-1 ring-white/10">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-secondary to-brand-dark p-4 flex justify-between items-center border-b border-slate-700">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center text-white font-serif font-bold text-xl border border-brand-accent shadow-inner">
                    A
                </div>
                <div>
                    <h3 className="text-white font-bold text-lg">Arora's Assistant</h3>
                    <p className="text-xs text-brand-accent flex items-center gap-1 font-medium">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        Online
                    </p>
                </div>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-2 hover:bg-slate-800 rounded-full transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900 scroll-smooth">
            {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed shadow-md
                        ${msg.role === 'user' 
                            ? 'bg-brand-primary text-white rounded-br-none' 
                            : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'}`}>
                        {msg.text}
                    </div>
                </div>
            ))}
            
            {/* Quick Actions (Show only if conversation is short to simulate initial menu) */}
            {messages.length < 3 && !isLoading && (
                <div className="flex flex-col gap-2 mt-4">
                    <button 
                        onClick={() => handleActionClick("I'd like to order food")}
                        className="bg-slate-800 hover:bg-brand-primary/20 hover:border-brand-primary border border-slate-700 text-slate-200 hover:text-white p-3 rounded-xl text-left transition-all flex justify-between items-center group"
                    >
                        <span>Order Food</span>
                        <span className="text-brand-primary group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                    <button 
                        onClick={() => handleActionClick("I'd like to book a table")}
                        className="bg-slate-800 hover:bg-brand-primary/20 hover:border-brand-primary border border-slate-700 text-slate-200 hover:text-white p-3 rounded-xl text-left transition-all flex justify-between items-center group"
                    >
                        <span>Book a Table</span>
                        <span className="text-brand-primary group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                    <button 
                        onClick={() => handleActionClick("Call Directly")}
                        className="bg-slate-800 hover:bg-brand-primary/20 hover:border-brand-primary border border-slate-700 text-slate-200 hover:text-white p-3 rounded-xl text-left transition-all flex justify-between items-center group"
                    >
                        <span>Call Directly</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-brand-primary">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                    </button>
                </div>
            )}

            {isLoading && (
                <div className="flex justify-start">
                    <div className="bg-slate-800 rounded-2xl p-4 rounded-bl-none border border-slate-700 shadow-md">
                        <div className="flex space-x-2">
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-slate-800 border-t border-slate-700">
            <div className="flex gap-2">
                <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about menu or book a table..."
                    className="flex-1 bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
                />
                <button 
                    onClick={() => handleSend()}
                    disabled={isLoading || !inputText.trim()}
                    className="bg-brand-primary hover:bg-brand-accent disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors shadow-lg"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                </button>
            </div>
            <p className="text-[10px] text-slate-500 text-center mt-2">
                Powered by Gemini AI & WhatsApp
            </p>
        </div>
      </div>
    </div>
  );
};

export default BookingAgent;