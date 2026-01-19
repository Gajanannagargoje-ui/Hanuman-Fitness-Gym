
import React from 'react';

const OnlineFeatures: React.FC = () => {
  const features = [
    {
      title: "Live Workout Streams",
      desc: "Join high-energy live sessions from your home every morning and evening.",
      icon: "fa-video"
    },
    {
      title: "AI Personal Trainer",
      desc: "24/7 access to our Gemini-powered divine fitness guru for instant advice.",
      icon: "fa-robot"
    },
    {
      title: "Customized Home Plans",
      desc: "Workouts tailored for zero-equipment environments and limited spaces.",
      icon: "fa-home"
    },
    {
      title: "Nutrition Dashboard",
      desc: "Log your meals and get instant Sattvic nutrition analysis.",
      icon: "fa-apple-whole"
    }
  ];

  return (
    <section className="py-24 bg-[#08081a] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-gradient uppercase tracking-tighter">Why Choose Online?</h2>
          <p className="text-gray-400 text-xl mt-4 font-bold uppercase tracking-widest">Safe, Effective, and Disciplined — Everywhere.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white/10 border-2 border-white/40 p-10 rounded-[50px] text-center hover:bg-white/20 transition-all group backdrop-blur-[40px] shadow-2xl">
              <div className="w-20 h-20 bg-gradient-main rounded-3xl flex items-center justify-center mx-auto mb-8 text-3xl text-white group-hover:scale-110 transition-transform shadow-xl border-2 border-white/20">
                <i className={`fas ${f.icon}`}></i>
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase text-white group-hover:text-[#f4c430] transition-colors drop-shadow-lg">{f.title}</h3>
              <p className="text-gray-400 font-bold leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OnlineFeatures;
