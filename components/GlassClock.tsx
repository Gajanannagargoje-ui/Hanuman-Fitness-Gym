
import React, { useState, useEffect } from 'react';

const GlassClock: React.FC = () => {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = dateTime.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit',
    hour12: true 
  });

  const dateString = dateTime.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="max-w-xl w-full bg-white/10 backdrop-blur-[55px] border-2 border-white/40 p-10 rounded-[50px] shadow-[0_30px_70px_rgba(0,0,0,0.6)] text-center transform hover:scale-105 transition-all duration-500">
      <div className="space-y-6">
        <h3 className="text-6xl md:text-[5.5rem] font-black text-white font-mono tracking-tighter drop-shadow-2xl tabular-nums">
          {timeString}
        </h3>
        <p className="text-[#f4c430] font-black uppercase tracking-[0.4em] text-sm md:text-lg border-t-2 border-white/10 pt-6">
          {dateString}
        </p>
      </div>
      <div className="mt-8 flex items-center justify-center gap-4">
        <div className="w-3.5 h-3.5 bg-[#e63946] rounded-full animate-ping shadow-[0_0_15px_#e63946]"></div>
        <span className="text-white/40 font-black uppercase tracking-[0.5em] text-[11px]">Real-time Spiritual Synchronization</span>
      </div>
    </div>
  );
};

export default GlassClock;
