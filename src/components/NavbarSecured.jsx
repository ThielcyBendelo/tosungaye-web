import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import audioService from '../services/audioService';
import analyticsService from '../services/analyticsService';
import { FaHome, FaUser, FaCode, FaBriefcase, FaTools, FaBars, FaTimes } from 'react-icons/fa';

export default function NavbarSecured() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  // Verrouillage du thème sombre
  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } catch (e) {
      // ignore
    }
  }, []);

  const toggleMenu = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    audioService.playClick();
    analyticsService.trackEvent('mobile_menu_toggle', { isOpen: newState, category: 'navigation' });
  };

  const handleNavClick = (section, e) => {
    e.preventDefault();
    if (isOpen) setIsOpen(false);
    audioService.playNavigate();
    analyticsService.trackEvent('navigation_click', { section, category: 'navigation' });
    if (section.startsWith('/')) {
      navigate(section);
    }
  };

  const navItems = [
    { href: '/', label: 'Accueil', icon: <FaHome /> },
    { href: '/about', label: 'À propos', icon: <FaUser /> },
    { href: '/skills', label: 'Compétences', icon: <FaCode /> },
    { href: '/experience', label: 'Expérience', icon: <FaBriefcase /> },
    { href: '/services', label: 'Services', icon: <FaTools /> },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-sky-500/10 bg-slate-950/95 backdrop-blur-lg shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo Identity (Bleu Ciel & Blanc) */}
          <div 
            className="flex flex-col justify-center cursor-pointer group" 
            onClick={() => navigate('/')}
          >
            <span className="text-xl font-black tracking-tighter bg-gradient-to-r from-white via-slate-100 to-sky-400 text-transparent bg-clip-text uppercase leading-none">
              Nono <span className="text-sky-400">Kimbangu</span>
            </span>
            <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest mt-1.5 font-mono">
              Cybersecurity Administrator
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={(e) => handleNavClick(item.href, e)}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-slate-300 hover:text-white hover:bg-sky-500/10 transition-all duration-200 font-medium text-sm"
              >
                <span className="text-lg opacity-60 text-sky-400">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-2xl text-white p-2 hover:text-sky-400 transition-colors">
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-slate-950 border-t border-slate-900 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={(e) => handleNavClick(item.href, e)}
              className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-sky-500/10 text-slate-200 hover:text-white transition-colors"
            >
              <span className="text-sky-400">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
