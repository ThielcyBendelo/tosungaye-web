import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaTerminal, FaNetworkWired, FaServer, FaLock, FaUserShield } from 'react-icons/fa';

const skillCategories = [
  {
    title: "Cybersécurité & Défense",
    icon: <FaShieldAlt className="text-sky-400" />,
    skills: [
      { name: "Pentesting (OWASP Top 10)", level: 85 },
      { name: "Cryptographie & Chiffrement", level: 75 },
      { name: "Analyse de Vulnérabilités", level: 70 },
      { name: "Gouvernance & Gestion des Incidents", level: 90 }
    ]
  },
  {
    title: "Maintenance & Systèmes",
    icon: <FaServer className="text-sky-400" />,
    skills: [
      { name: "Administration Linux / Windows Server", level: 95 },
      { name: "Virtualisation & Conteneurs (Docker)", level: 80 },
      { name: "Sauvegarde & Plans de Reprise (PRA)", level: 90 },
      { name: "Maintien en Condition Opérationnelle", level: 85 }
    ]
  },
  {
    title: "Réseaux & Infrastructures",
    icon: <FaNetworkWired className="text-sky-400" />,
    skills: [
      { name: "Architecture Réseau Sécurisée", level: 85 },
      { name: "Configuration Firewall & VPN", level: 90 },
      { name: "Monitoring Réseau (SIEM / Syslog)", level: 80 },
      { name: "Protocoles Routage & TCP/IP", level: 95 }
    ]
  },
  {
    title: "Ingénierie & DevSecOps",
    icon: <FaTerminal className="text-sky-400" />,
    skills: [
      { name: "Automation (Bash / Python Scripting)", level: 75 },
      { name: "Vite / React (Front-end Épuré)", level: 80 },
      { name: "Pipelines CI/CD & Sécurisation Git", level: 70 },
      { name: "SQL & Sécurisation des Bases de Données", level: 85 }
    ]
  }
];

export default function Skills() {
  return (
    <section className="bg-slate-950 min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header de la page */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter"
          >
            Arsenal <span className="text-sky-400">Technique</span>
          </motion.h2>
          <div className="h-0.5 w-16 bg-sky-500/50 mx-auto mt-4 mb-6"></div>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base font-medium">
            Matrice de compétences spécialisées en protection des données, administration système critique et intégration DevSecOps au sein de MUAMOKEL AGENCY.
          </p>
        </div>

        {/* Grille de Compétences Cyber-Tech */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 15 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-900/10 border border-slate-900 p-8 rounded-xl hover:border-sky-500/20 hover:bg-slate-900/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-slate-900 border border-slate-800/60 rounded-xl text-xl">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider font-mono">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx}>
                    <div className="flex justify-between text-xs mb-2 font-mono">
                      <span className="text-slate-400">{skill.name}</span>
                      <span className="text-sky-400 font-bold">{skill.level}%</span>
                    </div>
                    
                    {/* Barre de progression épurée */}
                    <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800/40">
                      <motion.div 
                        initial={{ width: 0 }} 
                        whileInView={{ width: `${skill.level}%` }} 
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }} 
                        className="h-full bg-gradient-to-r from-blue-600 to-sky-400 rounded-full" 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section Bonus: Stack Outillage Réseau */}
        <div className="mt-16 p-8 bg-slate-900/10 border border-slate-900 rounded-xl text-center">
          <h4 className="text-sky-400 text-sm font-bold uppercase mb-6 flex items-center justify-center gap-2 font-mono">
            <FaLock className="text-xs" /> Environnement de Contrôle & Diagnostic
          </h4>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 font-mono text-xs font-bold text-slate-500 tracking-wider">
            <span className="hover:text-slate-300 transition-colors cursor-default">KALI LINUX</span>
            <span className="hover:text-slate-300 transition-colors cursor-default">WIRESHARK</span>
            <span className="hover:text-slate-300 transition-colors cursor-default">BURP SUITE</span>
            <span className="hover:text-slate-300 transition-colors cursor-default">METASPLOIT</span>
            <span className="hover:text-slate-300 transition-colors cursor-default">NMAP / ZENMAP</span>
          </div>
        </div>

      </div>
    </section>
  );
}
