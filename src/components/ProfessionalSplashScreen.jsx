import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeartHandshake, ShieldCheck } from "lucide-react";

export default function ProfessionalSplashScreen({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  // Étapes orientées solidarité, sécurité et Mobile Money (durée totale ~2.2s pour ne pas ralentir l'utilisateur)
  const loadingSteps = useMemo(
    () => [
      { label: "Initialisation de Tosunga Ye RDC...", duration: 500 },
      { label: "Vérification des causes solidaires...", duration: 600 },
      { label: "Connexion sécurisée Mobile Money & Diaspora...", duration: 600 },
      { label: "Prêt à agir ensemble...", duration: 400 },
    ],
    []
  );

  // Positions fixes des particules pour éviter tout saut au re-rendu
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 17 + 7) % 100}%`,
        top: `${(i * 29 + 11) % 100}%`,
        duration: 2.5 + (i % 3),
        delay: (i % 4) * 0.4,
      })),
    []
  );

  useEffect(() => {
    let progressInterval;
    let stepTimeout;

    const runLoadingSequence = () => {
      if (currentStep < loadingSteps.length) {
        const step = loadingSteps[currentStep];
        const targetProgress = (currentStep + 1) * (100 / loadingSteps.length);

        progressInterval = setInterval(() => {
          setProgress((prev) => {
            const newProgress =
              prev + 100 / loadingSteps.length / (step.duration / 40);
            if (newProgress >= targetProgress) {
              clearInterval(progressInterval);
              return targetProgress;
            }
            return newProgress;
          });
        }, 40);

        stepTimeout = setTimeout(() => {
          setCurrentStep((prev) => prev + 1);
        }, step.duration);
      } else {
        setTimeout(() => {
          setIsLoading(false);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 500);
        }, 200);
      }
    };

    runLoadingSequence();

    return () => {
      clearInterval(progressInterval);
      clearTimeout(stepTimeout);
    };
  }, [currentStep, onComplete, loadingSteps]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-tosunga-black text-tosunga-white px-6"
        >
          {/* Arrière-plan animé (Noir profond + particules Vertes) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute w-1.5 h-1.5 bg-tosunga-green rounded-full opacity-30"
                style={{ left: p.left, top: p.top }}
                animate={{
                  y: [-15, -35, -15],
                  opacity: [0.2, 0.7, 0.2],
                  scale: [0.6, 1.1, 0.6],
                }}
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                  delay: p.delay,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* Grille géométrique subtile */}
            <div className="absolute inset-0 opacity-[0.06]">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <pattern id="tosunga-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#FFFFFF" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#tosunga-grid)" />
              </svg>
            </div>
          </div>

          {/* Contenu central */}
          <div className="relative z-10 w-full max-w-md text-center space-y-8">
            {/* Logo & Identité visuelle */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center space-y-4"
            >
              <div className="w-20 h-20 rounded-3xl bg-tosunga-green text-tosunga-white flex items-center justify-center shadow-lg shadow-tosunga-green/20">
                <HeartHandshake size={42} />
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-tosunga-white">
                  Tosunga<span className="text-tosunga-green">Ye</span>
                </h1>
                <p className="text-xs uppercase tracking-widest text-neutral-400 mt-1.5 font-semibold">
                  Solidarité • Transparence • RDC
                </p>
              </div>
            </motion.div>

            {/* Barre de progression */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="space-y-3"
            >
              <div className="text-neutral-300 text-sm font-medium min-h-[22px]">
                {currentStep < loadingSteps.length && (
                  <motion.span
                    key={currentStep}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {loadingSteps[currentStep]?.label}
                  </motion.span>
                )}
              </div>

              {/* Rail de progression Noir / Vert */}
              <div className="relative w-full h-2.5 bg-neutral-800 rounded-full overflow-hidden border border-neutral-700">
                <motion.div
                  className="absolute left-0 top-0 h-full bg-tosunga-green origin-left rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: progress / 100 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                />

                {/* Reflet lumineux blanc */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                />
              </div>

              <div className="flex justify-between items-center text-xs text-neutral-400 font-semibold">
                <span className="flex items-center gap-1 text-tosunga-green">
                  <ShieldCheck size={14} /> Plateforme vérifiée
                </span>
                <span className="text-tosunga-white">{Math.round(progress)}%</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
