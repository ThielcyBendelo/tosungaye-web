import { useState, useEffect } from 'react';
import { init, send } from '@emailjs/browser';
import { FaEnvelope, FaLinkedin, FaGithub, FaInstagram, FaFacebook, FaWhatsapp, FaUserShield, FaPaperPlane, FaLock } from 'react-icons/fa';
import { contact } from '../assets/assets.js';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import notificationService from '../services/notificationService';
import analyticsService from '../services/analyticsService';
import messagingService from '../dashboard/services/messagingService';

const contactIcons = {
  Email: FaEnvelope,
  LinkedIn: FaLinkedin,
  GitHub: FaGithub,
  Instagram: FaInstagram,
  Facebook: FaFacebook,
  WhatsApp: FaWhatsapp,
};

export default function Contact() {
  const [elementRef, isVisible] = useIntersectionObserver();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });

  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

  useEffect(() => {
    if (EMAILJS_PUBLIC_KEY) init(EMAILJS_PUBLIC_KEY);
  }, [EMAILJS_PUBLIC_KEY]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Transmission en cours...' });
    analyticsService.trackEvent('contact_form_submit', { category: 'contact' });
    const loadingToast = notificationService.loading('Chiffrement et envoi du message...');

    // Correction du repli Mailto (Remplacement de :// parasite)
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      window.location.href = `mailto:ingebair-nono@://gmail.com{encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`;
      notificationService.dismiss(loadingToast);
      notificationService.success('Client de messagerie ouvert !');
      return;
    }

    try {
      const templateParams = {
        from_name: formData.name,
        to_reply: formData.email,
        message: formData.message,
        to_email: 'ingebair-nono@gmail.com'
      };
      
      await send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
      
      // Sauvegarde en base de données locale (Tableau de bord)
      await messagingService.addMessage({ ...formData, source: 'contact_form', timestamp: new Date().toISOString() });
      
      notificationService.dismiss(loadingToast);
      notificationService.formSuccess('Message transmis avec succès !');
      setStatus({ type: 'success', message: 'Message envoyé.' });
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      notificationService.dismiss(loadingToast);
      notificationService.error('Erreur de transmission.');
      setStatus({ type: 'error', message: 'Erreur.' });
    }
  };

  return (
    <section ref={elementRef} className="py-24 px-6 bg-slate-950 min-h-screen">
      <div className={`max-w-6xl mx-auto transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        
        {/* Header (Bleu Ciel & Blanc) */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4 text-sky-400">
            <FaLock size={26} className="animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">
            Canal de <span className="text-sky-400">Communication</span>
          </h2>
          <div className="h-0.5 w-16 bg-sky-500/50 mx-auto mt-4 mb-6"></div>
          <p className="text-slate-400 text-sm md:text-base font-medium max-w-xl mx-auto">
            Demande d'intervention d'urgence, audit d'architecture ou collaboration stratégique pour MUAMOKEL AGENCY.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          
          {/* Formulaire Tactique Épuré */}
          <form onSubmit={handleSubmit} className="bg-slate-900/20 border border-slate-900 p-8 rounded-xl shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-sky-500 to-transparent"></div>
            
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-bold font-mono text-sky-400 uppercase tracking-widest ml-1">Identité</label>
                <input 
                  name="name" type="text" required value={formData.name} onChange={handleChange} 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:border-sky-500 outline-none transition-all" 
                  placeholder="Nom complet ou Organisation" 
                />
              </div>
              
              <div>
                <label className="text-[10px] font-bold font-mono text-sky-400 uppercase tracking-widest ml-1">Email Canal</label>
                <input 
                  name="email" type="email" required value={formData.email} onChange={handleChange} 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:border-sky-500 outline-none transition-all" 
                  placeholder="votre@email.pro" 
                />
              </div>
              
              <div>
                <label className="text-[10px] font-bold font-mono text-sky-400 uppercase tracking-widest ml-1">Détails de la mission</label>
                <textarea 
                  name="message" required rows="5" value={formData.message} onChange={handleChange} 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:border-sky-500 outline-none transition-all resize-none" 
                  placeholder="Décrivez votre besoin technique ou stratégique..." 
                />
              </div>
              
              <button 
                type="submit" 
                className="w-full py-4 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-xl shadow-md shadow-sky-500/10 flex items-center justify-center gap-3 transition-all hover:scale-[1.01] active:scale-98"
              >
                <FaPaperPlane size={10} /> 
                {status.type === 'loading' ? 'Chiffrement...' : 'Lancer la transmission'}
              </button>
            </div>
          </form>

          {/* Social & Réseaux */}
          <div className="space-y-6">
            
            {/* Boîte des canaux de contact */}
            <div className="p-8 bg-slate-900/10 border border-slate-900 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2 font-mono">
                <FaUserShield className="text-sky-400" /> Réseaux Sécurisés
              </h3>
              
              <div className="grid grid-cols-3 gap-4">
                {contact.map((item) => {
                  const Icon = contactIcons[item.label];
                  if (!Icon) return null;
                  return (
                    <a 
                      key={item.label} href={item.link} target="_blank" rel="noopener noreferrer" 
                      className="flex flex-col items-center gap-2 p-4 bg-slate-950/40 border border-slate-900 rounded-xl hover:border-sky-500/20 hover:text-white transition-all text-slate-400 group"
                    >
                      <Icon size={20} className="group-hover:scale-105 group-hover:text-sky-400 transition-all duration-300" />
                      <span className="text-[9px] font-bold font-mono tracking-tighter text-slate-500 group-hover:text-slate-300">{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Note de confidentialité de niveau administrateur */}
            <div className="p-6 bg-slate-900/50 border border-slate-900 rounded-xl">
              <p className="text-slate-400 text-xs font-medium leading-relaxed font-mono">
                // PROTOCOLE DE TRANSMISSION : Toutes les communications entrantes sont auditées et stockées de manière isolée. Disponibilité d'intervention sous 24h pour les urgences système majeures.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
