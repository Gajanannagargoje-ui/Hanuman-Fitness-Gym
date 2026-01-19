
import React, { useState, useEffect, useRef } from 'react';
import GlassCalendar from './GlassCalendar';
import GlassClock from './GlassClock';

const Tools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  // --- Stopwatch Logic ---
  const [swTime, setSwTime] = useState(0);
  const [swRunning, setSwRunning] = useState(false);
  const swIntervalRef = useRef<number | null>(null);

  const startStopwatch = () => {
    if (!swRunning) {
      setSwRunning(true);
      swIntervalRef.current = window.setInterval(() => {
        setSwTime((prev) => prev + 10);
      }, 10);
    } else {
      setSwRunning(false);
      if (swIntervalRef.current) clearInterval(swIntervalRef.current);
    }
  };

  const resetStopwatch = () => {
    setSwRunning(false);
    if (swIntervalRef.current) clearInterval(swIntervalRef.current);
    setSwTime(0);
  };

  const formatStopwatch = (ms: number) => {
    const min = Math.floor(ms / 60000);
    const sec = Math.floor((ms % 60000) / 1000);
    const centi = Math.floor((ms % 1000) / 10);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}.${centi.toString().padStart(2, '0')}`;
  };

  // --- Count Timer Logic ---
  const [timerLeft, setTimerLeft] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerIntervalRef = useRef<number | null>(null);

  const startTimer = () => {
    if (!timerRunning && timerLeft > 0) {
      setTimerRunning(true);
      timerIntervalRef.current = window.setInterval(() => {
        setTimerLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current!);
            setTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setTimerRunning(false);
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }
  };

  const resetTimer = () => {
    setTimerRunning(false);
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    setTimerLeft(0);
  };

  const setTimerHours = (hours: number) => {
    setTimerLeft(hours * 3600);
    setTimerRunning(false);
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
  };

  const formatTimer = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // --- Mission Notes Logic ---
  const [missionNotes, setMissionNotes] = useState(() => {
    return localStorage.getItem('warriorMissionNotes') || '';
  });
  useEffect(() => {
    localStorage.setItem('warriorMissionNotes', missionNotes);
  }, [missionNotes]);

  const dincharya = [
    { id: 1, label: "Wake UP", time: "04:00 AM - 04:30 AM", icon: "fa-sun" },
    { id: 2, label: "Freshen Up", time: "04:30 AM - 05:00 AM", icon: "fa-shower" },
    { id: 3, label: "Workout Exercise", time: "05:00 AM - 06:30 AM", icon: "fa-dumbbell" },
    { id: 4, label: "Planning Day", time: "07:00 AM - 07:30 AM", icon: "fa-list-check" },
    { id: 5, label: "Classes / College", time: "10:00 AM - 04:30 PM", icon: "fa-graduation-cap" },
    { id: 6, label: "Evening Exercise", time: "05:00 PM - 05:30 PM", icon: "fa-bolt" },
    { id: 7, label: "Self Study", time: "08:00 PM - 09:30 PM", icon: "fa-book-open" },
    { id: 8, label: "Sleep", time: "10:00 PM - 04:00 AM", icon: "fa-moon" },
  ];

  const tools = [
    { id: 'routine', title: 'Daily Routine', icon: 'fa-calendar-day', color: '#ef4444' },
    { id: 'mission', title: 'Mission', icon: 'fa-bullseye', color: '#06b6d4' },
    { id: 'stopwatch', title: 'Stop Watch', icon: 'fa-stopwatch', color: '#6366f1' },
    { id: 'timer', title: 'Count Timer', icon: 'fa-hourglass-start', color: '#10b981' },
    { id: 'clock', title: 'Digital Clock', icon: 'fa-clock', color: '#d946ef' },
    { id: 'calendar', title: 'Digital Calendar', icon: 'fa-calendar-alt', color: '#3b82f6' },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-[6rem] font-black text-gradient uppercase tracking-tighter leading-none mb-6">Warrior Toolkit</h2>
        <p className="text-gray-400 font-black uppercase tracking-[0.6em] text-xs md:text-sm">Divine Instruments for Disciplined Living</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => setActiveTool(tool.id)}
            className="group relative bg-white/10 border-2 border-white/40 backdrop-blur-[45px] p-12 rounded-[60px] transition-all flex flex-col items-center gap-6 overflow-hidden hover:scale-105 shadow-[0_30px_60px_rgba(0,0,0,0.6)] active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div 
              className="w-24 h-24 rounded-3xl flex items-center justify-center text-5xl transition-all group-hover:rotate-12 group-hover:scale-110 shadow-2xl border-2 border-white/20"
              style={{ backgroundColor: `${tool.color}25`, color: tool.color }}
            >
              <i className={`fas ${tool.icon}`}></i>
            </div>
            <span className="text-2xl font-black uppercase tracking-tighter text-white drop-shadow-md">{tool.title}</span>
            <div className="text-[10px] text-white/30 font-black uppercase tracking-[0.4em]">Initialize Ritual</div>
          </button>
        ))}
      </div>

      {activeTool && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/95 backdrop-blur-[60px] animate-in fade-in zoom-in duration-300">
          <div className="relative w-full max-w-5xl max-h-full overflow-y-auto bg-[#08081a]/95 border-2 border-white/40 rounded-[60px] p-8 md:p-20 shadow-[0_0_150px_rgba(255,255,255,0.05)]">
            
            <button 
              onClick={() => setActiveTool(null)} 
              className="absolute top-8 right-8 z-10 w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-[#ef4444] transition-all hover:rotate-90 border-2 border-white/30 backdrop-blur-md"
            >
              <i className="fas fa-times text-3xl"></i>
            </button>

            {/* DAILY ROUTINE VIEW - UPDATED COLORS */}
            {activeTool === 'routine' && (
              <div className="space-y-16">
                <div className="text-center">
                  <h3 className="text-5xl md:text-7xl font-black text-[#f4c430] uppercase tracking-tighter italic mb-4">Vedic Hanuman Dincharya</h3>
                  <p className="text-white/40 font-black uppercase tracking-[0.5em] text-[10px]">Optimal Timing for Peak Spiritual Mass</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {dincharya.map((item) => (
                    <div key={item.id} className="flex items-center gap-8 p-10 rounded-[40px] bg-white/10 border-2 border-white/20 hover:bg-white/20 transition-all group backdrop-blur-[30px] shadow-xl">
                      <div className="w-16 h-16 rounded-2xl bg-[#f4c430]/20 flex items-center justify-center text-3xl text-[#f4c430] group-hover:scale-110 transition-transform border border-white/10 shadow-lg">
                        <i className={`fas ${item.icon}`}></i>
                      </div>
                      <div>
                        {/* Label in Yellow */}
                        <span className="text-xs font-black text-[#f4c430] uppercase tracking-[0.3em] block mb-2">{item.label}</span>
                        {/* Time in White */}
                        <span className="text-2xl md:text-3xl font-black text-white">{item.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTool === 'mission' && (
              <div className="space-y-12">
                <div className="text-center">
                  <h3 className="text-5xl md:text-7xl font-black text-[#06b6d4] uppercase tracking-tighter mb-4">Warrior Mission</h3>
                  <p className="text-white/40 font-black uppercase tracking-[0.5em] text-[10px]">Your Sacred Objectives for the Cycle</p>
                </div>
                <textarea
                  value={missionNotes}
                  onChange={(e) => setMissionNotes(e.target.value)}
                  placeholder="Enter your mission details, training goals, and mental focus for today..."
                  className="w-full min-h-[450px] bg-black/40 border-2 border-white/30 rounded-[50px] p-12 text-2xl font-bold text-white outline-none focus:border-[#06b6d4] shadow-inner resize-none transition-all placeholder:text-white/5 backdrop-blur-[25px]"
                />
              </div>
            )}

            {activeTool === 'stopwatch' && (
              <div className="flex flex-col items-center py-20 gap-16">
                <div className="text-center">
                  <h3 className="text-5xl md:text-7xl font-black text-[#6366f1] uppercase tracking-tighter mb-4">Stop Watch</h3>
                  <p className="text-white/40 font-black uppercase tracking-[0.5em] text-[10px]">Precision For Infinite Discipline</p>
                </div>
                <div className="text-[8rem] md:text-[14rem] font-black text-white font-mono tracking-tighter tabular-nums drop-shadow-[0_0_50px_rgba(99,102,241,0.2)]">
                  {formatStopwatch(swTime)}
                </div>
                <div className="flex gap-8">
                  <button 
                    onClick={startStopwatch}
                    className={`${swRunning ? 'bg-[#ef4444]' : 'bg-[#6366f1]'} text-white px-20 py-8 rounded-[35px] font-black text-2xl uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all border-2 border-white/20`}
                  >
                    {swRunning ? 'Pause Cycle' : 'Ignite Cycle'}
                  </button>
                  <button 
                    onClick={resetStopwatch}
                    className="bg-white/10 text-white/50 px-20 py-8 rounded-[35px] font-black text-2xl uppercase tracking-widest hover:bg-white/20 transition-all border-2 border-white/20 backdrop-blur-xl shadow-lg"
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}

            {activeTool === 'timer' && (
              <div className="flex flex-col items-center py-20 gap-16">
                <div className="text-center">
                  <h3 className="text-5xl md:text-7xl font-black text-[#10b981] uppercase tracking-tighter mb-4">Count Timer</h3>
                  <p className="text-white/40 font-black uppercase tracking-[0.5em] text-[10px]">Endurance Cycles of the Bajrangi</p>
                </div>
                <div className="text-[8rem] md:text-[14rem] font-black text-white font-mono tracking-tighter tabular-nums drop-shadow-[0_0_50px_rgba(16,185,129,0.2)]">
                  {formatTimer(timerLeft)}
                </div>
                
                <div className="flex flex-wrap gap-4 justify-center max-w-2xl">
                  {[2, 3, 4, 5, 6, 7, 8].map(h => (
                    <button 
                      key={h}
                      onClick={() => setTimerHours(h)}
                      className="px-10 py-5 bg-white/10 border-2 border-white/20 rounded-[20px] font-black text-white/60 hover:text-white hover:bg-[#10b981] transition-all text-xl backdrop-blur-md shadow-xl"
                    >
                      {h} Hours
                    </button>
                  ))}
                </div>

                <div className="flex gap-8">
                  <button 
                    onClick={startTimer}
                    disabled={timerLeft === 0}
                    className={`${timerRunning ? 'bg-[#ef4444]' : 'bg-[#10b981]'} text-white px-20 py-8 rounded-[35px] font-black text-2xl uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all disabled:opacity-10 border-2 border-white/20`}
                  >
                    {timerRunning ? 'Halt' : 'Awaken'}
                  </button>
                  <button 
                    onClick={resetTimer}
                    className="bg-white/10 text-white/50 px-20 py-8 rounded-[35px] font-black text-2xl uppercase tracking-widest hover:bg-white/20 transition-all border-2 border-white/20 backdrop-blur-xl shadow-lg"
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}

            {activeTool === 'clock' && (
              <div className="flex flex-col items-center py-20 gap-12">
                <div className="text-center">
                  <h3 className="text-5xl md:text-7xl font-black text-[#d946ef] uppercase tracking-tighter mb-4">Divine Clock</h3>
                  <p className="text-white/40 font-black uppercase tracking-[0.5em] text-[10px]">Synchronization with Universal Time</p>
                </div>
                <GlassClock />
              </div>
            )}

            {activeTool === 'calendar' && (
              <div className="flex flex-col items-center py-20 gap-12">
                <div className="text-center">
                  <h3 className="text-5xl md:text-7xl font-black text-[#3b82f6] uppercase tracking-tighter mb-4">Warrior Calendar</h3>
                  <p className="text-white/40 font-black uppercase tracking-[0.5em] text-[10px]">Tracking Decades of Divine Strength</p>
                </div>
                <GlassCalendar />
              </div>
            )}

          </div>
        </div>
      )}
    </section>
  );
};

export default Tools;
