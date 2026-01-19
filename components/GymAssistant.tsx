
import React, { useState, useRef, useEffect } from 'react';
import { getFitnessAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

const GymAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', text: 'Namaste! I am your Hanuman Gym Assistant, your free lifetime fitness guru. How can I help you unleash your divine strength today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    const updatedMessages = [...messages, { role: 'user', text: userMsg } as ChatMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const advice = await getFitnessAdvice(userMsg, messages.slice(-5));
      setMessages(prev => [...prev, { role: 'assistant', text: advice || 'I am focused on my meditation. My guidance is yours forever, try again in a moment.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', text: 'The cosmic connection is weak, but my guidance remains free for you always. Try again.' }]);
    }
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="fixed inset-0 flex items-center justify-center p-4 md:p-10 bg-black/85 backdrop-blur-sm animate-in fade-in duration-300">
          {/* Big Screen Glass Card with Refined White Border */}
          <div className="bg-[#0f0f23]/65 backdrop-blur-[70px] border-[1.5px] border-white/60 w-full max-w-6xl h-[85vh] rounded-[60px] shadow-[0_0_120px_rgba(255,255,255,0.15)] flex flex-col overflow-hidden animate-in zoom-in duration-500 relative">
            
            {/* Header */}
            <div className="bg-gradient-main p-10 flex justify-between items-center border-b border-white/30">
              <div className="flex items-center gap-8">
                <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center border border-white/50 shadow-inner">
                  <i className="fas fa-om text-white text-5xl"></i>
                </div>
                <div>
                  <h3 className="font-black text-white uppercase tracking-[0.25em] text-4xl">Divine Warrior AI</h3>
                  <p className="text-white/80 text-[12px] uppercase tracking-[0.6em] font-black">Infinite Fitness Wisdom • Eternal Mentor</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/40 hover:rotate-90 transition-all border border-white/30 backdrop-blur-md"
              >
                <i className="fas fa-times text-4xl"></i>
              </button>
            </div>
            
            {/* Chat Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-12 md:p-20 space-y-14">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[78%] p-12 rounded-[50px] text-2xl md:text-3xl font-bold leading-relaxed border-2 ${
                    msg.role === 'user' 
                      ? 'bg-[#e63946]/60 border-white/50 text-white rounded-br-none shadow-[0_25px_60px_rgba(230,57,70,0.5)]' 
                      : 'bg-white/15 border-white/30 text-gray-100 rounded-bl-none shadow-2xl backdrop-blur-md'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border-2 border-white/30 p-12 rounded-[50px] text-[#f4c430] animate-pulse flex items-center gap-8 shadow-lg">
                    <i className="fas fa-om fa-spin text-4xl"></i>
                    <span className="font-black uppercase tracking-[0.5em] text-sm">Chanting Mantras of Strength...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-14 border-t border-white/30 flex gap-10 bg-black/50 backdrop-blur-xl">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Seek your divine path to absolute power..."
                className="flex-1 bg-white/5 border-2 border-white/50 rounded-full px-16 py-10 text-3xl focus:outline-none focus:border-[#f4c430] text-white font-bold placeholder:text-white/25 transition-all shadow-inner"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-[#f4c430] text-[#0f0f23] w-32 h-32 rounded-full flex items-center justify-center hover:bg-[#d4a017] hover:scale-105 transition-all disabled:opacity-50 border-2 border-white/70 shadow-[0_0_60px_rgba(244,196,48,0.5)] group"
              >
                <i className="fas fa-paper-plane text-5xl group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform"></i>
              </button>
            </div>

            <div className="px-16 py-8 bg-black/70 text-[13px] text-[#f4c430]/80 text-center uppercase tracking-[0.7em] font-black border-t border-white/20 backdrop-blur-md">
              Eternal Guru • Lifetime Divine Guidance • Accessible To Every Warrior
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-gradient-main w-28 h-28 rounded-full flex items-center justify-center shadow-[0_25px_80px_rgba(230,57,70,0.6)] hover:scale-110 transition-all animate-bounce border-2 border-white/50 backdrop-blur-md group"
          style={{ width: '110px', height: '110px' }}
        >
          <div className="relative">
            <i className="fas fa-om text-7xl text-white group-hover:rotate-12 transition-transform"></i>
            <span className="absolute -top-1 -right-1 w-7 h-7 bg-[#f4c430] rounded-full animate-ping"></span>
          </div>
        </button>
      )}
    </div>
  );
};

export default GymAssistant;
