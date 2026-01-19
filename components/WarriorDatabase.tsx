
import React from 'react';

interface Warrior {
  id: string;
  name: string;
  date: string;
  contact: string;
  address: string;
  status: 'Active' | 'Pending';
}

interface WarriorDatabaseProps {
  warriors: Warrior[];
}

const WarriorDatabase: React.FC<WarriorDatabaseProps> = ({ warriors }) => {
  return (
    <section id="warrior-db" className="py-24 bg-[#050515] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-gradient uppercase tracking-tighter">Warrior Records</h2>
          <p className="text-gray-400 text-xl mt-4 font-black uppercase tracking-widest">The Eternal Scroll of Enrolled Disciples</p>
        </div>

        <div className="overflow-x-auto bg-white/10 border-2 border-white/40 rounded-[40px] shadow-[0_30px_70px_rgba(0,0,0,0.6)] backdrop-blur-[45px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-white/20 bg-white/5">
                <th className="p-8 text-[#f4c430] font-black uppercase tracking-[0.2em] text-xs">Entry ID</th>
                <th className="p-8 text-[#f4c430] font-black uppercase tracking-[0.2em] text-xs">Warrior Name</th>
                <th className="p-8 text-[#f4c430] font-black uppercase tracking-[0.2em] text-xs">Joining Date</th>
                <th className="p-8 text-[#f4c430] font-black uppercase tracking-[0.2em] text-xs">Address</th>
                <th className="p-8 text-[#f4c430] font-black uppercase tracking-[0.2em] text-xs">Contact</th>
                <th className="p-8 text-[#f4c430] font-black uppercase tracking-[0.2em] text-xs text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {warriors.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-20 text-center text-gray-500 font-black uppercase tracking-[0.3em]">
                    No Warriors Enrolled In This Cycle Yet.
                  </td>
                </tr>
              ) : (
                warriors.map((warrior, idx) => (
                  <tr key={warrior.id} className="border-b border-white/10 hover:bg-white/10 transition-colors">
                    <td className="p-8 font-black text-white/40">#HANU-{idx + 101}</td>
                    <td className="p-8 font-black text-xl text-white uppercase drop-shadow-lg tracking-tighter">{warrior.name}</td>
                    <td className="p-8 font-bold text-gray-300">{warrior.date}</td>
                    <td className="p-8 font-bold text-gray-300 italic">{warrior.address}</td>
                    <td className="p-8 font-bold text-gray-300">{warrior.contact}</td>
                    <td className="p-8 text-center">
                      <div className={`px-4 py-2 rounded-xl inline-block font-black text-[10px] uppercase tracking-widest border-2 ${
                        warrior.status === 'Active' 
                          ? 'bg-[#10b981]/20 border-[#10b981] text-[#10b981] shadow-[0_0_20px_rgba(16,185,129,0.3)]' 
                          : 'bg-[#f4c430]/20 border-[#f4c430] text-[#f4c430] shadow-[0_0_20px_rgba(244,196,48,0.3)]'
                      }`}>
                        {warrior.status}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-10 text-center text-gray-500 font-black uppercase tracking-[0.5em] text-[10px] opacity-60">
          * Records are synchronized locally for the current cycle.
        </p>
      </div>
    </section>
  );
};

export default WarriorDatabase;
