
import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Smile } from 'lucide-react';
import { User } from '../types';

interface ChatModalProps {
  recipient: User;
  onClose: () => void;
}

export const ChatModal: React.FC<ChatModalProps> = ({ recipient, onClose }) => {
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState<{ text: string; sender: 'me' | 'them'; time: string }[]>([
    { text: `Hey! I saw your profile and love your work.`, sender: 'me', time: '10:00 AM' },
    { text: `Thanks! Would love to chat about potential collaboration.`, sender: 'them', time: '10:02 AM' }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleSend = () => {
    if (!message.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setHistory([...history, { text: message, sender: 'me', time: now }]);
    setMessage('');
    
    // Mock response
    setTimeout(() => {
      setHistory(prev => [...prev, { 
        text: "That sounds interesting! Let's talk more about the technical details.", 
        sender: 'them', 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }]);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="glass w-full max-w-md h-[100dvh] sm:h-[600px] sm:rounded-[2.5rem] flex flex-col overflow-hidden border border-white/10 shadow-2xl animate-in slide-in-from-bottom-10 duration-300">
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-4">
            <img src={recipient.avatar} className="w-10 h-10 rounded-xl object-cover" alt={recipient.name} />
            <div>
              <h3 className="font-bold text-white">{recipient.name}</h3>
              <p className="text-[10px] uppercase font-bold text-green-500">Online</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-slate-400 transition-all">
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
          {history.map((msg, i) => (
            <div key={i} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                msg.sender === 'me' 
                ? 'bg-purple-600 text-white rounded-tr-none' 
                : 'glass text-slate-200 rounded-tl-none border border-white/5'
              }`}>
                <p>{msg.text}</p>
                <p className={`text-[9px] mt-1 opacity-50 ${msg.sender === 'me' ? 'text-right' : 'text-left'}`}>{msg.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-6 pt-0 bg-transparent">
          <div className="relative flex items-center gap-2">
            <div className="flex-1 relative">
              <input 
                type="text" 
                className="w-full glass py-4 px-6 rounded-2xl text-white outline-none focus:ring-2 focus:ring-purple-500 pr-12"
                placeholder="Type a message..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-purple-400 transition-colors">
                <Smile size={20} />
              </button>
            </div>
            <button 
              onClick={handleSend}
              className="w-14 h-14 bg-purple-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20 hover:scale-105 transition-all"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
