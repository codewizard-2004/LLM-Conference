import React, { useRef, useEffect } from 'react';
import { Message, Agent } from '../types';
import { Send, User, Bot, AlertCircle } from 'lucide-react';

interface ChatInterfaceProps {
  messages: Message[];
  agents: Agent[];
  onSendMessage: (text: string) => void;
  isProcessing: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, agents, onSendMessage, isProcessing }) => {
  const [input, setInput] = React.useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;
    onSendMessage(input);
    setInput('');
  };

  const getAgent = (id: string) => agents.find(a => a.id === id);

  return (
    <div className="flex flex-col h-full bg-slate-900 border-l border-slate-800 shadow-2xl">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/50 backdrop-blur flex justify-between items-center">
        <h2 className="text-slate-200 font-semibold flex items-center gap-2">
          <AlertCircle size={16} className="text-blue-500" />
          Conference Log
        </h2>
        <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded-full">
          {messages.length} Events
        </span>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.length === 0 && (
            <div className="text-center text-slate-600 mt-10">
                <p>The stage is set.</p>
                <p className="text-sm">As moderator, introduce the topic to begin.</p>
            </div>
        )}
        
        {messages.map((msg) => {
          const isModerator = msg.senderId === 'moderator';
          const agent = !isModerator ? getAgent(msg.senderId) : null;
          
          if (msg.type === 'system') {
             return (
                 <div key={msg.id} className="flex justify-center my-4">
                     <span className="text-xs text-slate-500 bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700/50">
                         {msg.text}
                     </span>
                 </div>
             )
          }

          return (
            <div 
              key={msg.id} 
              className={`flex gap-3 ${isModerator ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                  isModerator 
                  ? 'bg-slate-700 border-slate-600 text-slate-300' 
                  : `bg-${agent?.color}-900/20 border-${agent?.color}-500/30 text-${agent?.color}-400`
              }`}>
                {isModerator ? <User size={14} /> : <Bot size={14} />}
              </div>

              {/* Bubble */}
              <div className={`flex flex-col max-w-[85%] ${isModerator ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold ${isModerator ? 'text-slate-400' : `text-${agent?.color}-400`}`}>
                        {isModerator ? 'Moderator' : agent?.name}
                    </span>
                    <span className="text-[10px] text-slate-600">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
                <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  isModerator 
                    ? 'bg-slate-700 text-slate-200 rounded-tr-none' 
                    : 'bg-slate-800 text-slate-300 border border-slate-700 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/50">
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message to the panel..."
            className="w-full bg-slate-800 text-slate-200 placeholder-slate-500 rounded-xl py-3 pl-4 pr-12 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
          />
          <button 
            type="submit" 
            disabled={!input.trim() || isProcessing}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-blue-400 disabled:opacity-50 disabled:hover:text-slate-400 transition-colors"
          >
            <Send size={18} />
          </button>
        </form>
        <div className="text-center mt-2">
            <span className="text-[10px] text-slate-600">
                {isProcessing ? 'Waiting for response...' : 'Ready for input'}
            </span>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;