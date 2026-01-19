
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import GymAssistant from './components/GymAssistant';
import Tools from './components/Tools';
import OnlineFeatures from './components/OnlineFeatures';
import GlassClock from './components/GlassClock';
import GlassCalendar from './components/GlassCalendar';
import WarriorDatabase from './components/WarriorDatabase';
import { MEMBERSHIP_PLANS } from './constants';
import { InquiryFormData } from './types';

interface Warrior {
  id: string;
  name: string;
  date: string;
  contact: string;
  address: string;
  status: 'Active' | 'Pending';
}

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'tools'>('home');
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  
  // Database State - Persisted to LocalStorage
  const [warriorDatabase, setWarriorDatabase] = useState<Warrior[]>(() => {
    const saved = localStorage.getItem('hanuman_warrior_db');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'Arjun Sharma', date: '2024-05-20', contact: '9356054409', address: 'Ambajogai', status: 'Active' },
      { id: '2', name: 'Priya Patil', date: '2024-05-21', contact: '9876543210', address: 'Pune', status: 'Active' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('hanuman_warrior_db', JSON.stringify(warriorDatabase));
  }, [warriorDatabase]);

  const [enrollData, setEnrollData] = useState({
    name: '',
    date: new Date().toISOString().split('T')[0],
    contact: '',
    address: 'Ambajogai'
  });
  
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    membershipChoice: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [enrollSuccess, setEnrollSuccess] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEnrollChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEnrollData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate database write
    setTimeout(() => {
      const newWarrior: Warrior = {
        id: Math.random().toString(36).substr(2, 9),
        name: enrollData.name,
        date: enrollData.date,
        contact: enrollData.contact,
        address: enrollData.address,
        status: 'Active'
      };

      setWarriorDatabase(prev => [newWarrior, ...prev]);
      setIsSubmitting(false);
      setEnrollSuccess(true);
      
      setTimeout(() => {
        setShowEnrollModal(false);
        setEnrollSuccess(false);
        setEnrollData({ name: '', date: new Date().toISOString().split('T')[0], contact: '', address: 'Ambajogai' });
      }, 2000);
    }, 1200);
  };

  const handleSelectPlan = (plan: string) => {
    setFormData(prev => ({ ...prev, membershipChoice: plan }));
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (view === 'tools') {
    return (
      <div className="min-h-screen bg-[#08081a] text-white">
        <Navbar setView={setView} currentView={view} />
        <div className="pt-24 pb-12">
          <Tools />
          <div className="text-center mt-12">
            <button 
              onClick={() => setView('home')}
              className="bg-white/10 hover:bg-white/20 text-white px-12 py-5 rounded-full font-black uppercase tracking-widest transition-all border-2 border-white/40 backdrop-blur-3xl shadow-2xl"
            >
              Return to Arena
            </button>
          </div>
        </div>
        <GymAssistant />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#08081a] text-white selection:bg-[#f4c430] selection:text-[#0f0f23]">
      <Navbar setView={setView} currentView={view} />
      <GymAssistant />

      {/* Warrior Enrollment Modal */}
      {showEnrollModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-[#0f0f23]/90 border-2 border-white/40 p-10 rounded-[50px] w-full max-w-lg shadow-[0_20px_60px_rgba(230,57,70,0.3)] backdrop-blur-[50px] animate-in zoom-in duration-300">
            {enrollSuccess ? (
              <div className="py-20 text-center space-y-8">
                <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
                  <i className="fas fa-check text-4xl text-white"></i>
                </div>
                <h3 className="text-3xl font-black text-white uppercase tracking-tighter">Warrior Enrolled</h3>
                <p className="text-gray-300 font-bold">Successfully Recorded In The Hall of Warriors.</p>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-3xl font-black text-gradient uppercase tracking-tighter">Enter The Arena</h3>
                  <button onClick={() => setShowEnrollModal(false)} className="text-white/40 hover:text-white transition-colors">
                    <i className="fas fa-times text-xl"></i>
                  </button>
                </div>
                <form onSubmit={handleEnrollSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#f4c430] uppercase tracking-[0.3em] block ml-4">Full Name</label>
                    <input required name="name" value={enrollData.name} onChange={handleEnrollChange} type="text" className="w-full bg-white/5 border-2 border-white/20 rounded-[20px] px-6 py-4 focus:border-[#f4c430] outline-none text-white font-bold backdrop-blur-md" placeholder="Arjun Sharma" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#f4c430] uppercase tracking-[0.3em] block ml-4">Joining Date</label>
                    <input required name="date" value={enrollData.date} onChange={handleEnrollChange} type="date" className="w-full bg-white/5 border-2 border-white/20 rounded-[20px] px-6 py-4 focus:border-[#f4c430] outline-none text-white font-bold backdrop-blur-md" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#f4c430] uppercase tracking-[0.3em] block ml-4">Phone Number</label>
                    <input required name="contact" value={enrollData.contact} onChange={handleEnrollChange} type="tel" className="w-full bg-white/5 border-2 border-white/20 rounded-[20px] px-6 py-4 focus:border-[#f4c430] outline-none text-white font-bold backdrop-blur-md" placeholder="9356054409" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#f4c430] uppercase tracking-[0.3em] block ml-4">Address</label>
                    <input required name="address" value={enrollData.address} onChange={(e) => setEnrollData(prev => ({ ...prev, address: e.target.value }))} type="text" className="w-full bg-white/5 border-2 border-white/20 rounded-[20px] px-6 py-4 focus:border-[#f4c430] outline-none text-white font-bold backdrop-blur-md" placeholder="Ambajogai" />
                  </div>
                  <button type="submit" disabled={isSubmitting} className="w-full bg-gradient-main py-6 rounded-[25px] font-black uppercase tracking-[0.2em] shadow-xl hover:scale-105 transition-all text-white text-lg border-2 border-white/20">
                    {isSubmitting ? 'Summoning...' : 'JOIN HALL OF WARRIORS'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Scroll to Top */}
      {showScrollTop && (
        <button 
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-[55] bg-gradient-main w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all border-2 border-white/40 backdrop-blur-xl"
        >
          <i className="fas fa-chevron-up text-white text-xl"></i>
        </button>
      )}

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=100&w=2070&auto=format&fit=crop" 
            alt="High Clarity Bodybuilder Workout" 
            className="w-full h-full object-cover scale-100 animate-slow-zoom brightness-[0.6] contrast-[1.25] saturate-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#08081a] z-10"></div>
          <div className="absolute inset-0 bg-radial-gradient-fade z-10"></div>
        </div>
        
        <div className="relative z-20 max-w-7xl space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 mt-12">
          <div className="inline-block px-10 py-3 border-2 border-[#f4c430]/40 rounded-full bg-black/40 backdrop-blur-[40px] mb-4">
            <span className="text-[#f4c430] text-[10px] md:text-xs font-black tracking-[0.5em] uppercase">Sacred Arena for Modern Warriors</span>
          </div>
          
          <div className="relative inline-block py-6">
            <h1 className="text-4xl sm:text-7xl md:text-[8rem] font-black tracking-tighter text-white leading-[0.85] drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] uppercase select-none">
              WELCOME TO <br/> <span className="text-gradient">HANUMAN FITNESS GYM</span>
            </h1>
          </div>
          
          <p className="text-lg md:text-3xl text-gray-300 font-bold max-w-4xl mx-auto leading-relaxed drop-shadow-2xl tracking-tight italic opacity-90">
            Forge an unstoppable spirit and a body made of iron. <br className="hidden md:block" /> Unleash your divine discipline today.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <button 
              onClick={() => setShowEnrollModal(true)}
              className="bg-gradient-main text-white px-10 md:px-16 py-6 rounded-[30px] text-lg font-black shadow-[0_20px_50px_rgba(230,57,70,0.4)] hover:scale-105 transition-all flex items-center justify-center gap-4 group border-2 border-white/20"
            >
              <i className="fas fa-id-card group-hover:animate-bounce"></i> ADD WARRIOR NAME
            </button>
            <button 
              onClick={() => setView('tools')}
              className="bg-white/10 backdrop-blur-[40px] border-2 border-white/40 text-white px-10 md:px-16 py-6 rounded-[30px] text-lg font-black hover:bg-white/20 transition-all flex items-center justify-center gap-4 group"
            >
              <i className="fas fa-bolt group-hover:animate-pulse"></i> WARRIOR TOOLS
            </button>
          </div>
        </div>
      </section>

      {/* About Section - Back Workout */}
      <section id="about" className="py-24 bg-[#08081a] px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-black text-gradient uppercase tracking-tighter">Divine Strength</h2>
            <p className="text-xl text-gray-300 font-medium leading-relaxed">
              Lord Hanuman is the eternal symbol of devotion and physical power. At Hanuman Fitness Gym, we strive to help you reach that pinnacle of health by combining traditional discipline with modern cutting-edge techniques.
            </p>
            <div className="grid grid-cols-2 gap-6">
               <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                  <h4 className="text-[#f4c430] font-black text-2xl">Bhakti</h4>
                  <p className="text-gray-500 text-sm">Devotion to your goals</p>
               </div>
               <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                  <h4 className="text-[#e63946] font-black text-2xl">Shakti</h4>
                  <p className="text-gray-500 text-sm">Power of your spirit</p>
               </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-main rounded-[50px] blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <img 
              src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=2070&auto=format&fit=crop" 
              alt="Man Back Workout Definition" 
              className="relative z-10 w-full aspect-square object-cover rounded-[50px] border-2 border-white/20 shadow-2xl transition-transform duration-700 group-hover:scale-[1.02] brightness-[1.1] contrast-[1.1]"
            />
          </div>
        </div>
      </section>

      {/* Divine Timing Section */}
      <section className="py-24 bg-[#08081a] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-gradient uppercase tracking-tighter">Divine Timing</h2>
            <p className="text-gray-400 font-black uppercase tracking-widest mt-4">Sync your spirit with the universe</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="flex justify-center">
              <GlassClock />
            </div>
            <div className="flex justify-center">
              <GlassCalendar />
            </div>
          </div>
        </div>
      </section>

      <OnlineFeatures />

      {/* Database Section */}
      <WarriorDatabase warriors={warriorDatabase} />

      <section id="membership" className="py-24 bg-[#050515] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black text-gradient uppercase tracking-tighter">The Offering</h2>
            <p className="text-gray-400 font-black uppercase tracking-widest mt-6">Choose your path to strength</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {MEMBERSHIP_PLANS.map((plan, idx) => (
              <div key={idx} className={`relative bg-white/10 border-2 ${plan.popular ? 'border-[#f4c430]' : 'border-white/30'} p-12 rounded-[50px] flex flex-col group backdrop-blur-[40px] hover:-translate-y-4 transition-all duration-500 shadow-2xl`}>
                {plan.popular && <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-main text-white px-8 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border-2 border-white/20 shadow-lg">Most Popular</span>}
                <h3 className="text-3xl font-black mb-8 uppercase text-center">{plan.name}</h3>
                <div className="text-center mb-10">
                  <span className="text-6xl font-black text-white">{plan.price}</span>
                  <span className="text-gray-400 text-xl ml-2 font-bold">{plan.duration}</span>
                </div>
                <ul className="space-y-6 mb-12 flex-grow">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-4 font-bold text-gray-300">
                      <i className="fas fa-check-circle text-[#f4c430]"></i> {feat}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => handleSelectPlan(`${plan.name} (${plan.price}${plan.duration})`)}
                  className={`w-full py-6 rounded-[25px] font-black text-lg tracking-widest transition-all border-2 border-white/10 ${plan.popular ? 'bg-gradient-main text-white shadow-xl' : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                  START JOURNEY
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-[#08081a] px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black text-gradient uppercase tracking-tighter">Divine Query</h2>
          </div>
          
          {submitted ? (
            <div className="bg-white/10 border-2 border-[#f4c430]/40 p-20 rounded-[80px] text-center space-y-10 animate-in zoom-in duration-700 backdrop-blur-[50px] shadow-2xl">
               <div className="w-32 h-32 bg-gradient-main rounded-full flex items-center justify-center mx-auto text-5xl text-white shadow-2xl animate-bounce border-2 border-white/30">
                  <i className="fas fa-hands-praying"></i>
               </div>
               <h3 className="text-5xl font-black text-white uppercase">Intent Received</h3>
               <p className="text-xl font-bold text-gray-300 max-w-xl mx-auto">The divine connection is established. A Guru will reach out to guide your training cycle soon.</p>
               <button onClick={() => setSubmitted(false)} className="bg-white/10 px-12 py-5 rounded-full text-[#f4c430] font-black uppercase tracking-widest hover:bg-white/20 transition-all border-2 border-white/20">New Inquiry</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white/10 border-2 border-white/40 p-12 md:p-20 rounded-[70px] space-y-12 backdrop-blur-[50px] shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-[#f4c430] uppercase tracking-widest ml-6">Full Name</label>
                  <input required name="fullName" value={formData.fullName} onChange={handleInputChange} type="text" className="w-full bg-black/40 border-2 border-white/20 rounded-[30px] px-8 py-6 focus:border-[#f4c430] text-white outline-none font-bold text-xl backdrop-blur-md" placeholder="Arjun Sharma" />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-[#f4c430] uppercase tracking-widest ml-6">Communication Link (Email)</label>
                  <input required name="email" value={formData.email} onChange={handleInputChange} type="email" className="w-full bg-black/40 border-2 border-white/20 rounded-[30px] px-8 py-6 focus:border-[#f4c430] text-white outline-none font-bold text-xl backdrop-blur-md" placeholder="warrior@gym.com" />
                </div>
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full py-8 rounded-[35px] bg-gradient-main text-white text-3xl font-black shadow-2xl hover:scale-[1.02] transition-all tracking-[0.2em] uppercase border-2 border-white/20">
                {isSubmitting ? 'Summoning...' : '🔥 SEND DIVINE INTENT'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer - WHITE BACKGROUND AS REQUESTED */}
      <footer className="bg-white py-24 px-6 text-center shadow-[0_-20px_50px_rgba(0,0,0,0.05)] border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h4 className="text-4xl md:text-6xl font-black text-gradient uppercase mb-8">Hanuman Fitness</h4>
          <p className="text-gray-900 font-black text-lg uppercase tracking-[0.3em] mb-4">🕉️ Rooted In Ambajogai, Maharashtra</p>
          <div className="flex justify-center gap-8 mb-12">
            <a href="#" className="w-14 h-14 rounded-2xl border-2 border-gray-100 bg-gray-50 flex items-center justify-center hover:bg-orange-50 hover:border-orange-500 transition-all shadow-lg text-gray-900"><i className="fab fa-instagram text-xl"></i></a>
            <a href="#" className="w-14 h-14 rounded-2xl border-2 border-gray-100 bg-gray-50 flex items-center justify-center hover:bg-orange-50 hover:border-orange-500 transition-all shadow-lg text-gray-900"><i className="fab fa-facebook-f text-xl"></i></a>
            <a href="#" className="w-14 h-14 rounded-2xl border-2 border-gray-100 bg-gray-50 flex items-center justify-center hover:bg-orange-50 hover:border-orange-500 transition-all shadow-lg text-gray-900"><i className="fab fa-youtube text-xl"></i></a>
          </div>
          <p className="text-gray-400 text-[11px] font-black tracking-[0.8em] uppercase py-6 opacity-60">
            © 2026 HANUMAN FITNESS • JAI BAJRANG BALI
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
