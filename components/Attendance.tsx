
import React from 'react';

const Attendance: React.FC = () => {
  const attendanceData = [
    { id: 1, name: "Arjun S.", status: ["P", "P", "P", "A", "P", "P", "P"] },
    { id: 2, name: "Priya P.", status: ["P", "P", "P", "P", "P", "A", "P"] },
    { id: 3, name: "Rahul D.", status: ["A", "P", "P", "P", "P", "P", "P"] },
    { id: 4, name: "Sneha K.", status: ["P", "A", "P", "P", "P", "P", "A"] },
    { id: 5, name: "Vikram M.", status: ["P", "P", "A", "P", "P", "P", "P"] },
  ];

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <section id="attendance" className="py-24 bg-[#050515] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-gradient uppercase tracking-tighter">Warrior Attendance</h2>
          <p className="text-gray-400 text-xl mt-4 font-black uppercase tracking-widest">Tracking Divine Discipline in the Online Arena.</p>
        </div>

        <div className="overflow-x-auto bg-white/10 border-2 border-white/40 rounded-[40px] shadow-[0_30px_70px_rgba(0,0,0,0.6)] backdrop-blur-[45px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-white/20 bg-white/5">
                <th className="p-8 text-[#f4c430] font-black uppercase tracking-[0.2em] text-xs">No.</th>
                <th className="p-8 text-[#f4c430] font-black uppercase tracking-[0.2em] text-xs">Warrior Name</th>
                {days.map(day => (
                  <th key={day} className="p-8 text-[#e63946] font-black uppercase tracking-[0.2em] text-xs text-center">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((warrior, idx) => (
                <tr key={warrior.id} className="border-b border-white/10 hover:bg-white/10 transition-colors">
                  <td className="p-8 font-black text-white/40">{idx + 1}</td>
                  <td className="p-8 font-black text-xl text-white uppercase drop-shadow-lg tracking-tighter">{warrior.name}</td>
                  {warrior.status.map((s, i) => (
                    <td key={i} className="p-8 text-center">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto font-black text-sm border-2 ${s === 'P' ? 'bg-[#10b981]/20 border-[#10b981] text-[#10b981] shadow-[0_0_20px_rgba(16,185,129,0.3)]' : 'bg-[#e63946]/20 border-[#e63946] text-[#e63946] shadow-[0_0_20px_rgba(230,57,70,0.3)]'}`}>
                        {s}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-10 text-center text-gray-500 font-black uppercase tracking-[0.5em] text-[10px] opacity-60">
          * P = Present (Logged In) | A = Absent (Rest Day)
        </p>
      </div>
    </section>
  );
};

export default Attendance;
