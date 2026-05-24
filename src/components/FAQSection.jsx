import React from "react";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";

const faqs = [
  {
    question: "Quels types de projets sécurisés réalisez-vous chez MUAMOKEL AGENCY ?",
    answer: "En tant qu'agence de développement, nous concevons des architectures web complexes, des applications mobiles et des infrastructures cloud. Sous ma supervision, chaque projet intègre des protocoles SecOps stricts pour garantir une immunité native face aux cybermenaces.",
  },
  {
    question: "Comment intégrez-vous la cybersécurité dans vos cycles de développement ?",
    answer: "Nous appliquons le principe du 'Security by Design'. Dès la phase de prototypage, nous modélisons les menaces. Pendant le codage, nous effectuons des audits de vulnérabilité automatisés et des tests d'intrusion (pentesting) avant chaque déploiement en production.",
  },
  {
    question: "Quelles sont vos garanties en matière de conformité et protection des données ?",
    answer: "Nous déployons un chiffrement de bout en bout (AES-256), une gestion granulaire des accès (IAM) et des configurations réseaux isolées. Nos solutions sont rigoureusement alignées sur les standards de l'OWASP et les réglementations internationales de protection des données.",
  },
  {
    question: "Quel support technique et maintenance système proposez-vous après livraison ?",
    answer: "Nous assurons une gouvernance continue. Cela inclut le monitoring proactif de vos serveurs en temps réel, le déploiement immédiat de correctifs de sécurité critiques et un support technique dédié pour maintenir une résilience système absolue.",
  },
];

function FAQSection() {
  return (
    <section className="py-20 px-4 bg-slate-950" id="faq">
      <div className="max-w-4xl mx-auto">
        
        {/* En-tête de section (Bleu Ciel, Blanc & Noir) */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white">
            FAQ <span className="text-sky-400">& GOUVERNANCE</span>
          </h2>
          <div className="h-0.5 w-16 bg-sky-500/50 mx-auto mt-4 mb-6"></div>
          <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto">
            Réponses techniques sur nos protocoles de développement sécurisé et notre maintenance système.
          </p>
        </div>

        {/* Liste des FAQ */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <details 
              key={idx} 
              className="group border border-slate-900 bg-slate-900/30 rounded-xl overflow-hidden transition-all duration-300 open:border-sky-500/30 open:bg-slate-900/60"
            >
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none select-none">
                <div className="flex items-center gap-4">
                  <FaQuestionCircle className="text-sky-400/70 text-lg group-open:text-sky-400 transition-colors" />
                  <span className="font-bold text-slate-200 text-base md:text-lg group-hover:text-white transition-colors tracking-tight">
                    {faq.question}
                  </span>
                </div>
                <FaChevronDown className="text-slate-600 text-sm group-open:rotate-180 group-open:text-sky-400 transition-all duration-300" />
              </summary>
              
              <div className="px-6 pb-6 ml-9">
                <div className="h-[1px] bg-slate-800/60 mb-4 w-full"></div>
                <p className="text-slate-400 leading-relaxed text-sm md:text-base font-medium">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQSection;
