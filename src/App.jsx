import React, { Suspense, useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import MobileBottomNav from "./components/MobileBottomNav";
import BlogPage from "./pages/BlogPage";
import { ThemeProvider } from "./contexts/ThemeContext.jsx";
import PrivateRoute from "./components/PrivateRoute";
import FloatingSupportButton from "./components/FloatingSupportButton";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProfessionalSplashScreen from "./components/ProfessionalSplashScreen";

// Astuce performance RDC : Utilisation de React.lazy() pour ne charger la page que lorsque l'utilisateur clique dessus
const Home = React.lazy(() => import("./pages/Home"));
const CampaignsPage = React.lazy(() => import("./pages/CampaignsPage"));
const CampaignDetailPage = React.lazy(() => import("./pages/CampaignDetailPage"));
const RequestHelpPage = React.lazy(() => import("./pages/RequestHelpPage"));
const HowItWorksPage = React.lazy(() => import("./pages/HowItWorksPage"));
const TransparencyPage = React.lazy(() => import("./pages/TransparencyPage"));
const AboutPage = React.lazy(() => import("./pages/AboutPage"));
const ContactPage = React.lazy(() => import("./pages/ContactPage"));
const ServicesPage = React.lazy(() => import("./pages/ServicesPage"));

import SecureLogin from "./components/SecureLogin";
import SecureRegister from "./components/SecureRegister";

import {
  AdminHome,
  PaymentManagement,
  Analytics,
  Messaging,
  Profile,
} from "./dashboard";
import FinanceDashboard from "./dashboard/FinanceDashboard";
import AdminLayout from "./dashboard/components/AdminLayout";

// --- 1. Composant Boule Verte de Progression Centrale ---
const CenterGreenLoader = ({ message = "Chargement en cours..." }) => (
  <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-white/75 backdrop-blur-xs transition-opacity duration-300">
    <div className="relative flex items-center justify-center">
      {/* Halo extérieur pulsant */}
      <div className="absolute w-16 h-16 bg-tosunga-green/20 rounded-full animate-ping" />
      {/* Anneau rotatif */}
      <div className="w-12 h-12 border-4 border-tosunga-green border-t-transparent rounded-full animate-spin" />
      {/* Boule verte centrale */}
      <div className="absolute w-4 h-4 bg-tosunga-green rounded-full animate-pulse" />
    </div>
    <p className="mt-4 text-sm font-medium text-tosunga-black/80 animate-pulse">
      {message}
    </p>
  </div>
);

// --- 2. Barre de progression fine en haut ---
const TopProgressBar = () => {
  const { pathname } = useLocation();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    setProgress(30);

    const timer1 = setTimeout(() => setProgress(75), 100);
    const timer2 = setTimeout(() => setProgress(100), 250);
    const timer3 = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 450);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent">
      <div
        className="h-full bg-tosunga-green transition-all duration-200 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

// --- 3. Gestion du Scroll, Transition et Détection de lenteur ---
const PageTransition = ({ children }) => {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [isSlowLoading, setIsSlowLoading] = useState(false);

  useEffect(() => {
    // Remonte immédiatement en haut de la page
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    setIsVisible(false);
    setIsSlowLoading(true);

    // Affiche la page avec transition
    const renderTimer = setTimeout(() => {
      setIsVisible(true);
    }, 50);

    // Maintient brièvement la boule verte si le rendu est lourd
    const loaderTimer = setTimeout(() => {
      setIsSlowLoading(false);
    }, 350);

    return () => {
      clearTimeout(renderTimer);
      clearTimeout(loaderTimer);
    };
  }, [pathname]);

  return (
    <>
      {isSlowLoading && <CenterGreenLoader />}
      <div
        className={`transition-all duration-300 ease-out transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        {children}
      </div>
    </>
  );
};

// --- 4. Contenu principal ---
const AppContent = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");
  const [isOffline, setIsOffline] = useState(!navigator.onLine);


  // Détecte si l'utilisateur perd la connexion internet en RDC
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-tosunga-white text-tosunga-black">
      <TopProgressBar />

      {/* Alerte automatique en cas de perte de réseau */}
      {isOffline && (
        <div className="bg-amber-600 text-white text-xs text-center py-1.5 px-4 font-medium z-50">
          Connexion internet instable ou coupée. Vérifiez votre réseau mobile.
        </div>
      )}

      {!isDashboard && <Navbar />}

      <main className="flex-grow pb-28 lg:pb-0">
        {/* Suspense déclenche automatiquement la boule verte centrale si le fichier de la page met du temps à télécharger */}
        <Suspense fallback={<CenterGreenLoader message="Chargement de la page..." />}>
          <PageTransition>
            <Routes location={location} key={location.pathname}>
              {/* Pages principales Tosunga Ye */}
              <Route path="/" element={<Home />} />
              <Route path="/cagnottes" element={<CampaignsPage />} />
              <Route path="/cagnottes/:id" element={<CampaignDetailPage />} />
              <Route path="/demander-aide" element={<RequestHelpPage />} />
              <Route path="/blog" element={<BlogPage />} />

              {/* Crédibilité, Transparence & Informations */}
              <Route path="/comment-ca-marche" element={<HowItWorksPage />} />
              <Route path="/transparence" element={<TransparencyPage />} />
              <Route path="/a-propos" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/services" element={<ServicesPage />} />

              {/* Authentification */}
              <Route path="/login" element={<SecureLogin />} />
              <Route path="/register" element={<SecureRegister />} />

              {/* Tableau de bord Administrateur Tosunga Ye */}
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <AdminLayout />
                  </PrivateRoute>
                }
              >
                <Route index element={<AdminHome />} />
                <Route path="payments" element={<PaymentManagement />} />
                <Route path="finance" element={<FinanceDashboard />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="messages" element={<Messaging />} />
                <Route path="profile" element={<Profile />} />
              </Route>

              {/* Redirection par défaut vers l'accueil */}
              <Route path="*" element={<Home />} />
            </Routes>
          </PageTransition>
        </Suspense>
      </main>

      {!isDashboard && <Footer />}
      {!isDashboard && <MobileBottomNav />}
      <FloatingSupportButton />
    </div>
  );
};

const App = () => {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <ThemeProvider>
      {!splashDone && (
        <ProfessionalSplashScreen onComplete={() => setSplashDone(true)} />
      )}
      {splashDone && (
        <>
          <ToastContainer
            position="top-right"
            autoClose={3500}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
          <AppContent />
        </>
      )}
    </ThemeProvider>
  );
};

export default App;
