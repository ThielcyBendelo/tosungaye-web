import React from "react";
import { FaServer, FaCodeBranch, FaShieldAlt, FaEnvelope, FaCheck, FaLock } from "react-icons/fa";

const services = [
  {
    title: "MCO & Surveillance Infrastructures",
    icon: <FaServer />,
    description: "Maintien en Condition Opérationnelle de vos architectures serveurs et parcs critiques.",
    template: "Supervision 24/7, monitoring des ressources (SIEM), gestion proactive des incidents matériels, patch management et optimisation des performances cloud.",
    benefits: ["Disponibilité SLA 99.9%", "Support Systèmes N1/N2/N3", "Audits de Performance", "Mises à jour micro-logicielles"],
    price: "Sur Devis",
    tag: "Maintenance"
  },
  {
    title: "Cyber-Défense & Gouvernance SecOps",
    icon: <FaShieldAlt />,
    description: "Protection périmétrique avancée, isolation réseau et immunisation des données d'entreprise.",
    template: "Déploiement de pare-feux de nouvelle génération (NGFW), implémentation de protocoles Zero Trust, chiffrement AES-256 et audits réguliers de vulnérabilités.",
    benefits: ["Sécurité Périmétrique & Réseau", "Chiffrement complet des bases", "Tests d'intrusion (Pentesting)", "Conformité & Durcissement"],
    price: "Sur Devis",
    tag: "Sécurité"
  },
  {
    title: "Audit de Code & Intégration DevSecOps",
    icon: <FaCodeBranch />,
    description: "Injection des normes de sécurité natives dès les premières phases du cycle de développement.",
    template: "Analyse statique et dynamique du code source (SAST/DAST), automatisation de la conformité dans vos pipelines CI/CD et durcissement des API.",
    benefits: ["Audits OWASP Top 10", "Sécurisation Pipelines CI/CD", "Contrôles Automatisés", "Validation d'Architecture"],
    price: "Sur Devis",
    tag: "Ingénierie"
  },
  {
    title: "Continuité d'Activité & Reprise (PCA/PRA)",
    icon: <FaLock />,
    description: "Garantie de résilience et restauration instantanée de vos systèmes après sinistre ou cyberattaque.",
    template: "Modélisation des menaces logiques et physiques, mise en place de politiques de sauvegardes immuables et stratégies d'orchestration de basculement à chaud.",
    benefits: ["Plan de Reprise d'Activité", "Backups Immuables (Anti-Ransomware)", "Plans de Continuité (PCA)", "Gestion de Crise Technique"],
    price: "Sur Devis",
    tag: "Résilience"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        
        {/* Header de Section (Bleu Ciel & Blanc) */}
        <div className="text-center mb-16">
          <span className="text-sky-400 font-mono font-bold tracking-widest uppercase text-xs">Solutions Professionnelles</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2 uppercase tracking-tighter">
            Catalogue de <span className="text-sky-400">Services</span>
          </h2>
          <div className="h-0.5 w-16 bg-sky-500/50 mx-auto mt-4 mb-6"></div>
        </div>

        {/* Grille des Cartes de Services */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="bg-slate-900/10 border border-slate-900 rounded-xl p-8 shadow-xl hover:border-sky-500/10 transition-all duration-300 flex flex-col group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="text-3xl text-sky-400 bg-slate-900 border border-slate-800/60 p-4 rounded-xl group-hover:scale-105 transition-transform duration-300">
                  {service.icon}
                </div>
                <span className="text-[10px] font-bold bg-slate-900 border border-slate-800/40 text-slate-400 px-3 py-1 rounded-full uppercase tracking-widest font-mono">
                  {service.tag}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
                {service.title}
              </h3>
              
              <p className="text-slate-400 text-sm mb-6 leading-relaxed font-medium">
                {service.description}
              </p>

              {/* Encadré Protocole style Terminal */}
              <div className="bg-slate-900/40 border border-slate-900 p-4 rounded-xl mb-6 border-l-2 border-sky-400">
                <span className="text-[10px] text-sky-400 font-bold uppercase mb-1 block font-mono tracking-wide">Protocole d'intervention</span>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">{service.template}</p>
              </div>

              {/* Avantages techniques */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {service.benefits.map((b, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <FaCheck className="text-emerald-500 text-2xs" /> 
                    <span className="truncate">{b}</span>
                  </div>
                ))}
              </div>

              {/* Zone des Boutons d'Action — Corrigée et Validée */}
              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <a 
                  href={`mailto:ingebair-nono@://gmail.com{encodeURIComponent(service.title)}&body=Bonjour%20Nono,%0D%0A%0D%0AJe%20souhaite%20obtenir%20un%20devis%20pour%20le%20service%20suivant%20:%20${encodeURIComponent(service.title)}.%0D%0A%0D%0AMerci%20de%20me%20recontacter.`}
                  className="flex-1 flex items-center justify-center py-3.5 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-xl transition-all shadow-md shadow-sky-500/10 text-xs font-mono tracking-wide uppercase active:scale-98 text-center"
                >
                  Demander un devis
                </a>
                
                <a 
                  href={`mailto:ingebair-nono@://gmail.com`} 
                  className="flex items-center justify-center gap-2 px-6 py-3.5 border border-slate-900 bg-slate-950/40 text-slate-300 rounded-xl font-bold hover:border-sky-500/40 hover:text-sky-400 transition-all duration-300"
                  title="Nous contacter par e-mail"
                >
                  <FaEnvelope size={14} />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
