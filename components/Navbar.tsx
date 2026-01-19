import React, { useState, useEffect } from 'react';

interface NavbarProps {
  setView: (view: 'home' | 'tools') => void;
  currentView: 'home' | 'tools';
}

const Navbar: React.FC<NavbarProps> = ({ setView, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Arena', id: 'home', action: () => setView('home') },
    { label: 'Warrior Tools', id: 'tools', action: () => setView('tools') },
    { label: 'Enrollment', id: 'contact', action: () => { setView('home'); setTimeout(() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'}), 100) } }
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 bg-orange-600 ${isScrolled ? 'shadow-2xl py-3' : 'py-5 shadow-lg'}`}>
      <nav className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button onClick={() => setView('home')} className="flex items-center gap-4 group text-left">
          {/* Circular Logo Image */}
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white bg-white flex items-center justify-center shadow-lg group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?q=80&w=200&auto=format&fit=crop" 
              alt="Hanuman Gym Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl md:text-3xl font-black leading-none uppercase tracking-tighter text-white">HANUMAN</span>
            <span className="text-[10px] md:text-xs font-black tracking-[0.4em] uppercase text-white/90">FITNESS GYM</span>
          </div>
        </button>
        
        <ul className="hidden lg:flex gap-12">
          {navItems.map((item) => (
            <li key={item.id}>
              <button 
                onClick={item.action}
                className={`text-xs font-black uppercase tracking-[0.3em] transition-colors relative group text-white hover:text-orange-100 ${currentView === item.id ? 'opacity-100' : 'opacity-80 hover:opacity-100'}`}
              >
                {item.label}
                <span className={`absolute -bottom-2 left-0 h-0.5 bg-white transition-all duration-300 ${currentView === item.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a href="https://wa.me/9356054409" target="_blank" className="hidden md:flex items-center gap-2 px-8 py-3 rounded-full font-black text-[10px] hover:scale-105 transition-transform tracking-[0.3em] bg-white text-orange-600 shadow-xl">
            <i className="fab fa-whatsapp text-lg"></i> 9356054409
          </a>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-3xl text-white"
          >
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full p-12 bg-orange-600 border-t border-white/10 shadow-2xl animate-in slide-in-from-top duration-500">
          <ul className="flex flex-col gap-10 text-center">
            {navItems.map((item) => (
              <li key={item.id}>
                <button 
                  onClick={() => { item.action(); setIsMobileMenuOpen(false); }}
                  className="text-3xl font-black uppercase tracking-[0.2em] text-white"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;