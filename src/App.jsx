import React, { Suspense, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import MobileBottomNav from "./components/MobileBottomNav";

import { ThemeProvider } from "./contexts/ThemeContext.jsx";
import PrivateRoute from "./components/PrivateRoute";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProfessionalSplashScreen from "./components/ProfessionalSplashScreen";

// Vérifiez que ces 8 fichiers existent bien dans B:\tosungaye\frontend\src\pages\
import Home from "./pages/Home";
import CampaignsPage from "./pages/CampaignsPage";
import CampaignDetailPage from "./pages/CampaignDetailPage";
import RequestHelpPage from "./pages/RequestHelpPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import TransparencyPage from "./pages/TransparencyPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ServicesPage from "./pages/ServicesPage";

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


// Composant interne pour masquer Navbar/Footer dans l'espace Admin
const AppContent = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <div className="min-h-screen flex flex-col bg-tosunga-white text-tosunga-black">
      {!isDashboard && <Navbar />}

      <main className="flex-grow pb-28 lg:pb-0">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center">
              <div className="w-10 h-10 border-4 border-tosunga-green border-t-transparent rounded-full animate-spin" />
            </div>
          }
        >
          <Routes>
            {/* Pages principales Tosunga Ye */}
            <Route path="/" element={<Home />} />
            <Route path="/cagnottes" element={<CampaignsPage />} />
            <Route path="/cagnottes/:id" element={<CampaignDetailPage />} />
            <Route path="/demander-aide" element={<RequestHelpPage />} />

            {/* Crédibilité, Transparence & Informations (Clé pour Donateurs & Investisseurs) */}
            <Route path="/comment-ca-marche" element={<HowItWorksPage />} />
            <Route path="/transparence" element={<TransparencyPage />} />
            <Route path="/a-propos" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
             <Route path="/services" element={<ServicesPage />} />

            {/* Authentification (Bénéficiaires, Donateurs & Équipe) */}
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
              {/* Vue d'ensemble : cagnottes en attente de validation, urgences */}
              <Route index element={<AdminHome />} />
              {/* Gestion des transactions Mobile Money (M-Pesa, Airtel, Orange, Visa) */}
              <Route path="payments" element={<PaymentManagement />} />
              {/* Revenus des commissions Tosunga Ye vs Frais opérateurs */}
              <Route path="finance" element={<FinanceDashboard />} />
              {/* Statistiques d'impact pour les investisseurs */}
              <Route path="analytics" element={<Analytics />} />
              {/* Support bénéficiaires & donateurs */}
              <Route path="messages" element={<Messaging />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            {/* Redirection par défaut vers l'accueil */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>

      {!isDashboard && <Footer />}
      {!isDashboard && <MobileBottomNav />}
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
