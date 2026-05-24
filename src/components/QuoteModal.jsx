import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import emailService from '../services/emailService';
import { FaUser, FaEnvelope, FaPhone, FaBuilding, FaTools, FaClock, FaPaperPlane, FaTimes, FaUserShield, FaLink } from 'react-icons/fa';

// Alignement exact sur le catalogue de services mis à jour
const SERVICES = [
  { value: 'MCO & Surveillance Infrastructures', label: 'Maintien en Condition Opérationnelle (MCO)' },
  { value: 'Cyber-Défense & Gouvernance SecOps', label: 'Cyber-Défense & Gouvernance SecOps' },
  { value: 'Audit de Code & Intégration DevSecOps', label: 'Audit de Code & Intégration DevSecOps' },
  { value: 'Continuité d\'Activité & Reprise (PCA/PRA)', label: 'Plan de Reprise d\'Activité (PRA)' },
];

const TIMELINES = [
  { value: 'urgent', label: "CRITIQUE (Incident / Brèche de sécurité)" },
  { value: '1-2-semaines', label: '1-2 semaines (Audit de vulnérabilités)' },
  { value: '1-2-mois', label: '1-2 mois (Déploiement d\'infrastructure)' },
  { value: 'flexible', label: 'Planification stratégique flexible' },
];

const initialState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  website: '',
  projectType: '',
  timeline: '',
  message: '',
};

const QuoteModal = ({ isOpen, onClose, defaultService }) => {
  const [formData, setFormData] = useState({ ...initialState, projectType: defaultService || '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) setFormData({ ...initialState, projectType: defaultService || '' });
  }, [isOpen, defaultService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Identité requise';
    if (!formData.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) newErrors.email = 'Email non conforme';
    if (!formData.projectType) newErrors.projectType = 'Sélectionnez un protocole';
    if (!formData.timeline) newErrors.timeline = 'Échéance requise';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      const res = await emailService.sendQuoteRequest(formData);
      setResult(res);
      if (res.success) setTimeout(onClose, 2000);
    } catch {
      setResult({ success: false, message: "Échec de la transmission sécurisée." });
    }
    setLoading(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div 
            className="bg-slate-900 border border-slate-800 rounded-xl shadow-2xl w-full max-w-xl relative overflow-hidden"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
          >
            {/* Header avec indicateur de sécurité Bleu Ciel */}
            <div className="bg-slate-900 border-b border-slate-800 p-5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sky-400">
                <FaUserShield className="animate-pulse" />
                <span className="text-xs font-bold font-mono uppercase tracking-widest">Demande d'Intervention Sécurisée</span>
              </div>
              <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                <FaTimes size={18} />
              </button>
            </div>

            <div className="p-8 max-h-[80vh] overflow-y-auto">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Identité */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold font-mono text-sky-400 uppercase ml-1">Nom / Identifiant</label>
                    <div className="relative mt-1">
                      <FaUser className="absolute left-3 top-3.5 text-slate-500 text-xs" />
                      <input 
                        name="name" type="text" required value={formData.name} onChange={handleChange} 
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-slate-200 text-sm focus:border-sky-500 transition-all outline-none" 
                        placeholder="Agent/Client Name" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold font-mono text-sky-400 uppercase ml-1">Email Canal Sécurisé</label>
                    <div className="relative mt-1">
                      <FaEnvelope className="absolute left-3 top-3.5 text-slate-500 text-xs" />
                      <input 
                        name="email" type="email" required value={formData.email} onChange={handleChange} 
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-slate-200 text-sm focus:border-sky-500 transition-all outline-none" 
                        placeholder="contact@agency.com" 
                      />
                    </div>
                  </div>
                </div>

                {/* Société & Site */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <FaBuilding className="absolute left-3 top-3.5 text-slate-500 text-xs" />
                    <input 
                      name="company" placeholder="Société / Agence" value={formData.company} onChange={handleChange} 
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-slate-200 text-sm focus:border-sky-500 outline-none transition-all" 
                    />
                  </div>
                  <div className="relative">
                    <FaLink className="absolute left-3 top-3.5 text-slate-500 text-xs" />
                    <input 
                      name="website" placeholder="URL Site Web" value={formData.website} onChange={handleChange} 
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-slate-200 text-sm focus:border-sky-500 outline-none transition-all" 
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label className="text-[10px] font-bold font-mono text-sky-400 uppercase ml-1">Protocole d'intervention souhaité</label>
                  <div className="relative mt-1">
                    <FaTools className="absolute left-3 top-3.5 text-slate-500 text-xs" />
                    <select 
                      name="projectType" value={formData.projectType} onChange={handleChange} 
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-slate-300 text-sm appearance-none focus:border-sky-500 outline-none transition-all"
                    >
                      <option value="">Sélectionner un service...</option>
                      {SERVICES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                    </select>
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <label className="text-[10px] font-bold font-mono text-sky-400 uppercase ml-1">Échéance de déploiement / Urgence</label>
                  <div className="relative mt-1">
                    <FaClock className="absolute left-3 top-3.5 text-slate-500 text-xs" />
                    <select 
                      name="timeline" value={formData.timeline} onChange={handleChange} 
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-slate-300 text-sm appearance-none focus:border-sky-500 outline-none transition-all"
                    >
                      <option value="">Niveau d'urgence...</option>
                      {TIMELINES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <textarea 
                  name="message" rows="3" placeholder="Détails techniques du projet ou incidents constatés..." 
                  value={formData.message} onChange={handleChange} 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-200 text-sm focus:border-sky-500 transition-all outline-none resize-none" 
                />

                {/* Status Message */}
                {result && (
                  <div className={`p-3 rounded-xl text-center text-xs font-mono font-bold ${result.success ? 'bg-emerald-950/30 text-emerald-400 border border-emerald-500/20' : 'bg-rose-950/30 text-rose-400 border border-rose-500/20'}`}>
                    {result.message}
                  </div>
                )}

                {/* Submit Button */}
                <button 
                  type="submit" 
                  disabled={loading} 
                  className="w-full py-3.5 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-md shadow-sky-500/10"
                >
                  {loading ? "Chiffrement en cours..." : <><FaPaperPlane size={10} /> Transmettre la demande</>}
                </button>
                
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuoteModal;
