import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa';
import { contact } from '../assets/assets.js';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const socialIcons = {
    Email: FaEnvelope,
    LinkedIn: FaLinkedin,
    GitHub: FaGithub,
    Instagram: FaInstagram,
    Facebook: FaFacebook,
    WhatsApp: FaWhatsapp,
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-sky-500/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-10">
          
          {/* Identité Unique (Alignée sur la Navbar) */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex flex-col justify-center mb-4 text-center md:text-left">
              <span className="text-xl font-black tracking-tighter bg-gradient-to-r from-white via-slate-100 to-sky-400 text-transparent bg-clip-text uppercase leading-none">
                Nono Kimbangu<span className="text-sky-400">.Sec</span>
              </span>
              <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest mt-1.5 font-mono">
                Cybersecurity Administrator
              </span>
            </div>
            <p className="text-xs leading-relaxed text-center md:text-left max-w-xs text-slate-400">
              Associé et Directeur de la Sécurité chez <span className="text-slate-200 font-medium">MUAMOKEL AGENCY</span>. Architecture résiliente et gouvernance des systèmes critiques.
            </p>
          </div>

          {/* Navigation Épurée */}
          <div className="text-center">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6 font-mono">Navigation</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <li><Link to="/" className="hover:text-sky-400 transition-colors">Accueil</Link></li>
              <li><Link to="/about" className="hover:text-sky-400 transition-colors">À propos</Link></li>
              <li><Link to="/skills" className="hover:text-sky-400 transition-colors">Compétences</Link></li>
              <li><Link to="/projects" className="hover:text-sky-400 transition-colors">Projets</Link></li>
              <li><Link to="/services" className="hover:text-sky-400 transition-colors">Services</Link></li>
              <li><Link to="/contact" className="hover:text-sky-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Canaux de communication chiffrés */}
          <div className="flex flex-col items-center md:items-end">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6 font-mono">Canaux Sécurisés</h4>
            <div className="flex gap-3">
              {contact.map((item) => {
                const Icon = socialIcons[item.label];
                if (!Icon) return null;
                
                let href = item.link;
                if (item.label === 'Email' && !/^mailto:/i.test(href)) {
                  href = `mailto:${href}`;
                }
                
                return (
                  <a
                    key={item.label}
                    href={href}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-900 border border-slate-800/60 rounded-xl text-slate-400 hover:text-slate-950 hover:bg-sky-400 hover:border-sky-400 transition-all duration-300 shadow-md"
                    aria-label={item.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom Bar Technique */}
        <div className="pt-8 border-t border-slate-900/60 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-mono text-slate-500">
          <p>© {currentYear} NONO KIMBANGU — ALL SYSTEMS OPERATIONAL</p>
          <div className="flex gap-6">
            <span className="flex items-center gap-2 text-slate-400">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span> 
              Infrastructure Sécurisée 
            </span>
            <span className="text-slate-700">v3.0.0-Sec</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
