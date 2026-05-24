import { experiences } from '../assets/assets.js';
import { FaBriefcase, FaBuilding, FaCalendarAlt, FaHome, FaHandshake, FaGraduationCap, FaShieldAlt, FaServer } from 'react-icons/fa';
import { motion } from 'framer-motion';

const roleIcon = (type) => {
  switch ((type || '').toLowerCase()) {
    case 'internship':
    case 'stage':
      return FaGraduationCap;
    case 'contract':
    case 'freelance':
      return FaHandshake;
    case 'remote':
      return FaHome;
    case 'security':
    case 'cyber':
      return FaShieldAlt;
    case 'maintenance':
    case 'sysadmin':
      return FaServer;
    default:
      return FaBriefcase;
  }
};

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="bg-slate-950 py-24 px-4 min-h-screen">
      <div className="max-w-5xl mx-auto">
        
        {/* Header (Bleu Ciel & Blanc) */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">
            Parcours <span className="text-sky-400">Opérationnel</span>
          </h2>
          <div className="h-0.5 w-16 bg-sky-500/50 mx-auto mt-4 mb-6"></div>
          <p className="text-slate-400 text-sm md:text-base font-medium">
            Historique des déploiements d'infrastructures et des audits de cybersécurité.
          </p>
        </div>

        {/* Timeline Container Épuré */}
        <motion.div 
          className="relative border-l border-slate-900 ml-4 md:ml-12 space-y-10" 
          variants={containerVariants} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
        >
          {experiences.map((exp, idx) => {
            const Icon = roleIcon(exp.type);
            return (
              <motion.div key={idx} className="relative pl-8 md:pl-12" variants={itemVariants}>
                
                {/* Point de repère sur la ligne du temps style Diode Réseau */}
                <div className="absolute -left-[5.5px] top-1.5 w-2.5 h-2.5 bg-sky-400 rounded-full z-10 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />

                {/* Content Card Style Cyber-Tech */}
                <div className="group bg-slate-900/10 border border-slate-900 p-6 rounded-xl hover:border-sky-500/20 hover:bg-slate-900/30 transition-all duration-300 shadow-xl">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                    
                    <div className="flex items-center gap-4">
                      {/* Enveloppe de l'icône */}
                      <div className="p-3 bg-slate-900 border border-slate-800/60 rounded-xl text-sky-400 group-hover:bg-sky-500 group-hover:text-slate-950 transition-colors duration-300">
                        <Icon size={18} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors duration-300">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                          <FaBuilding size={11} />
                          <span className="text-slate-300 font-semibold uppercase tracking-wider font-mono text-xs">{exp.company}</span>
                        </div>
                      </div>
                    </div>

                    {/* Badge Date de Type Badge d'Accès */}
                    <div className="flex items-center gap-2 bg-slate-950 px-4 py-1.5 rounded-xl border border-slate-900 text-slate-400 text-xs font-mono tracking-wide">
                      <FaCalendarAlt className="text-sky-500/70" /> {exp.year}
                    </div>

                  </div>

                  {/* Zone de Description */}
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed border-t border-slate-900/60 pt-4 mt-4 font-medium">
                    {exp.description}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
