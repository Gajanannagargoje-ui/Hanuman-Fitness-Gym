
import React, { useState } from 'react';

const GlassCalendar: React.FC = () => {
  const [viewDate, setViewDate] = useState(new Date());
  const today = new Date();

  const month = viewDate.toLocaleString('default', { month: 'long' });
  const year = viewDate.getFullYear();

  const daysInMonth = new Date(year, viewDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, viewDate.getMonth(), 1).getDay();
  
  const prevMonth = () => {
    const newDate = new Date(viewDate);
    newDate.setMonth(viewDate.getMonth() - 1);
    if (newDate.getFullYear() >= 2023) {
      setViewDate(newDate);
    }
  };

  const nextMonth = () => {
    const newDate = new Date(viewDate);
    newDate.setMonth(viewDate.getMonth() + 1);
    setViewDate(newDate);
  };

  const goToToday = () => {
    setViewDate(new Date());
  };

  const calendarDays = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const isToday = (day: number | null) => {
    return day === today.getDate() && 
           viewDate.getMonth() === today.getMonth() && 
           viewDate.getFullYear() === today.getFullYear();
  };

  return (
    <div className="max-w-xl w-full mx-auto bg-white/10 backdrop-blur-[55px] border-2 border-white/40 p-10 md:p-14 rounded-[60px] shadow-[0_40px_100px_rgba(0,0,0,0.7)] transform transition-all duration-700">
      {/* Calendar Header */}
      <div className="flex justify-between items-center mb-10 pb-8 border-b-2 border-white/10">
        <div className="text-left">
          <h3 className="text-3xl md:text-5xl font-black text-white leading-none uppercase tracking-tighter drop-shadow-lg">
            {month}
          </h3>
          <p className="text-[#f4c430] font-black uppercase tracking-[0.6em] mt-2 text-xs">{year}</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={prevMonth}
            disabled={viewDate.getFullYear() === 2023 && viewDate.getMonth() === 0}
            className="w-14 h-14 rounded-2xl bg-white/10 border-2 border-white/30 flex items-center justify-center hover:bg-[#e63946] transition-all disabled:opacity-20 disabled:cursor-not-allowed group shadow-xl backdrop-blur-md"
          >
            <i className="fas fa-chevron-left text-white group-hover:scale-125 transition-transform"></i>
          </button>
          <button 
            onClick={goToToday}
            className="px-6 h-14 rounded-2xl bg-white/10 border-2 border-white/30 flex items-center justify-center hover:bg-white/20 text-[10px] font-black uppercase tracking-widest text-[#f4c430] backdrop-blur-md shadow-xl"
          >
            Today
          </button>
          <button 
            onClick={nextMonth}
            className="w-14 h-14 rounded-2xl bg-white/10 border-2 border-white/30 flex items-center justify-center hover:bg-[#10b981] group transition-all shadow-xl backdrop-blur-md"
          >
            <i className="fas fa-chevron-right text-white group-hover:scale-125 transition-transform"></i>
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-3 md:gap-5 text-center">
        {weekdays.map(d => (
          <div key={d} className="text-[#e63946] font-black text-[10px] uppercase tracking-widest mb-6 opacity-60">{d}</div>
        ))}
        {calendarDays.map((d, i) => (
          <div 
            key={i} 
            className={`h-12 w-12 md:h-16 md:w-16 flex items-center justify-center rounded-[20px] md:rounded-[25px] font-black transition-all text-sm md:text-xl border-2
              ${isToday(d) ? 'bg-gradient-main text-white scale-110 shadow-2xl border-white/60 ring-4 ring-[#f4c430]/20' : 'border-transparent'} 
              ${d ? 'text-white hover:bg-white/20 cursor-pointer hover:text-[#f4c430] hover:border-white/30 backdrop-blur-sm shadow-sm' : 'opacity-0'}`}
          >
            {d}
          </div>
        ))}
      </div>
      
      {/* Footer Info */}
      <div className="mt-12 pt-8 border-t-2 border-white/10 flex flex-col items-center gap-3">
        <div className="flex items-center gap-4">
           <div className="w-2.5 h-2.5 bg-[#10b981] rounded-full animate-pulse shadow-[0_0_15px_#10b981]"></div>
           <span className="text-white/40 font-black uppercase tracking-[0.5em] text-[10px]">Sacred Sync • Infinite Cycle</span>
        </div>
      </div>
    </div>
  );
};

export default GlassCalendar;
