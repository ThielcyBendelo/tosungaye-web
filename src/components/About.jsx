import { about, profile1Image as profileImg } from '../assets/assets.js';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaTerminal, FaCogs, FaMapMarkerAlt, FaFileDownload, FaHandshake, FaUserShield } from 'react-icons/fa';
import LazyImage from './LazyImage';
import GoogleMapsSection from './GoogleMapsSection';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // Spécialités techniques réadaptées au rôle d'administrateur cyber et associé
  const details = [
    { 
      icon: <FaShieldAlt />, 
      title: "Gouvernance & Cybersécurité", 
      text: "Conception de politiques de sécurité globales, audit d'architectures réseau, gestion d'identités (IAM) et conformité réglementaire." 
    },
    { 
      icon: <FaTerminal />, 
      title: "Ingénierie DevSecOps", 
      text: "Intégration native des barrières de sécurité et d'analyses de vulnérabilité au sein des pipelines de déploiement de nos applications." 
    },
    { 
      icon: <FaCogs />, 
      title: "Maintenance & Résilience", 
      text: "Supervision continue d'infrastructures critiques, gestion de crises, plans de reprise d'activité (PRA) et maintien en condition opérationnelle." 
    },
    { 
      icon: <FaHandshake />, 
      title: "Direction & Partenariat", 
      text: "Co-pilotage de MUAMOKEL AGENCY, arbitrage stratégique et alignement des impératifs cyber avec les objectifs business de nos clients." 
    },
  ];

  return (
    <div className="bg-slate-950 pt-24 min-h-screen">
      <motion.section 
        className="max-w-6xl mx-auto px-6 pb-20" 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true }} 
        variants={containerVariants}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Colonne Gauche : Identité Visuelle Cyber-Tech */}
          <motion.div className="lg:col-span-4 flex flex-col items-center" variants={itemVariants}>
            <div className="relative group">
              
              {/* Effet halo bleu ciel diffus en arrière-plan */}
              <div className="absolute -inset-2 bg-gradient-to-br from-sky-500 via-blue-600 to-transparent rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-all duration-700"></div>
              
              {/* Cadre Principal Cyber-Tech */}
              <div className="relative w-56 h-56 md:w-72 md:h-72 bg-slate-900 border border-sky-500/30 rounded-2xl overflow-hidden p-1.5 shadow-[0_0_30px_rgba(56,189,248,0.1)] group-hover:border-sky-400 transition-colors duration-500">
                
                {/* Ligne laser décorative animée en arrière-plan */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-[bounce_2s_infinite] transition-opacity"></div>
                
                {/* Conteneur interne de l'image */}
                <div className="w-full h-full rounded-xl overflow-hidden border border-slate-950 bg-slate-950">
                  <LazyImage 
                    src={profileImg} 
                    alt="Nono Kimbangu" 
                    className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0" 
                    style={{ objectPosition: 'center 10%' }} 
                  />
                </div>
                
                {/* Grille HUD overlay subtile style cockpit */}
                <div className="absolute inset-0 pointer-events-none border border-sky-500/10 rounded-xl m-1.5 bg-gradient-to-b from-sky-500/[0.02] to-transparent"></div>
              </div>
              
              {/* Badge d'administration de sécurité repositionné et épuré */}
              <div className="absolute -bottom-3 -right-3 bg-slate-950 border border-sky-500/40 p-3.5 rounded-xl text-sky-400 shadow-xl shadow-black/80 transition-all duration-300 group-hover:border-sky-400 group-hover:text-white">
                <FaUserShield size={20} />
              </div>
            </div>

            {/* Carte d'identité professionnelle */}
            <div className="mt-8 text-center bg-slate-900/30 p-6 rounded-xl border border-slate-900 w-full backdrop-blur-md">
              <h3 className="text-white font-black text-2xl mb-1 tracking-tighter uppercase">Nono Kimbangu</h3>
              <p className="text-sky-400 font-mono text-xs uppercase tracking-[0.15em] font-bold">Cyber Security Admin // Partner</p>
              
              <div className="mt-4 pt-4 border-t border-slate-900 flex items-center justify-center gap-2 text-slate-400 text-sm font-medium">
                <FaMapMarkerAlt className="text-sky-400" /> Kinshasa, RDC (HQ)
              </div>
              
              <button className="mt-6 flex items-center justify-center gap-2 w-full py-3 bg-slate-900 border border-slate-800 hover:border-sky-500/30 hover:bg-sky-500 hover:text-slate-950 text-white text-xs font-bold rounded-xl transition-all duration-300 font-mono tracking-wide">
                <FaFileDownload /> EXPÉDIER LE CV TECHNIQUE
              </button>
            </div>
          </motion.div>

          {/* Colonne Droite : Dossier d'Expertise */}
          <div className="lg:col-span-8">
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter leading-none">
                Gouvernance <br />
                <span className="text-sky-400">Stratégique</span>
              </h2>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-10 text-justify font-medium">
                {about || "Administrateur en cybersécurité et associé au sein de MUAMOKEL AGENCY. Mon rôle consiste à concevoir des architectures informatiques imperméables aux attaques, à auditer les processus de développement et à piloter la résilience de nos solutions cloud afin de garantir une intégrité numérique totale à nos partenaires."}
              </p>
            </motion.div>

            {/* Grille des spécialités techniques Bleu Ciel / Anthracite */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {details.map((item, index) => (
                <motion.div 
                  key={index} 
                  variants={itemVariants} 
                  className="p-6 bg-slate-900/10 border border-slate-900 rounded-xl hover:border-sky-500/20 hover:bg-slate-900/40 transition-all duration-300 group"
                >
                  <div className="text-sky-400 text-2xl mb-4 group-hover:scale-105 transition-transform">{item.icon}</div>
                  <h4 className="text-white font-bold text-lg mb-2 uppercase tracking-tight font-mono">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed font-medium">{item.text}</p>
                </motion.div>
              ))}
            </div>

            {/* Devise Opérationnelle d'expert */}
            <motion.div variants={itemVariants} className="mt-12 p-8 bg-slate-900/20 border-l-2 border-sky-400 rounded-r-xl" >
              <h5 className="text-sky-400 font-mono uppercase text-[10px] tracking-widest mb-2 font-bold">Protocole de Vigilance</h5>
              <p className="text-slate-200 italic text-lg font-serif">
                "La sécurité n'est pas un obstacle au développement, c'est l'armure qui permet d'avancer plus vite, plus loin et sans compromis."
              </p>
            </motion.div>
          </div>

        </div>
      </motion.section>

      {/* Séparateur et section carte */}
      <div className="border-t border-slate-900/60 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <GoogleMapsSection />
      </div>
    </div>
  );
}
