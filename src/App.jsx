import { lazy, Suspense, useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from "./site/Layout";
import { useTwoStepGuard } from "./site/auth-helpers";
import { watchAccounts } from "./lib/accounts";

const named = (load, name) => lazy(() => load().then((module) => ({ default: module[name] })));
const campaigns = () => import("./site/Campaigns");
const info = () => import("./site/Info");
const auth = () => import("./site/Auth");

const SocialApp = lazy(() => import("./social/SocialApp"));
const RequestHelp = lazy(() => import("./site/RequestHelp"));
const Admin = lazy(() => import("./site/Admin"));
const CampaignList = named(campaigns, "CampaignList");
const CampaignDetail = named(campaigns, "CampaignDetail");

// Le fil social a sa propre navigation (barres haute et basse).
const SOCIAL = /^\/($|(reels|messages|explorer|profil)(\/|$))/;

const PAGES = [
  ["cagnottes", CampaignList],
  ["cagnottes/:id", CampaignDetail],
  ["demander-aide", RequestHelp],
  ["comment-ca-marche", named(info, "HowItWorks")],
  ["a-propos", named(info, "About")],
  ["confidentialite", named(info, "Privacy")],
  ["transparence", named(info, "Transparency")],
  ["contact", named(info, "Contact")],
  ["blog", named(info, "News")],
  ["login", named(auth, "Login")],
  ["register", named(auth, "Register")],
  ["mot-de-passe", named(auth, "ForgotPassword")],
  ["nouveau-mot-de-passe", named(auth, "NewPassword")],
  ["admin", Admin],
];

const Loading = () => <p role="status" className="py-24 text-center text-sm text-neutral-500">Chargement…</p>;

export default function App() {
  const { pathname } = useLocation();
  const [offline, setOffline] = useState(!navigator.onLine);
  useTwoStepGuard();
  useEffect(() => watchAccounts(), []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return (
    <>
      <ToastContainer position="top-center" autoClose={3500} />
      {offline && <p className="bg-amber-600 text-white text-xs text-center py-1.5 px-4">Connexion internet coupée. Vérifiez votre réseau.</p>}
      <Suspense fallback={<Loading />}>
        {SOCIAL.test(pathname) ? (
          <SocialApp />
        ) : (
          <Routes>
            <Route element={<Layout />}>
              {PAGES.map(([path, page]) => {
                const Component = page;
                return <Route key={path} path={path} element={<Suspense fallback={<Loading />}><Component /></Suspense>} />;
              })}
              <Route path="dashboard/*" element={<Navigate to="/admin" replace />} />
              <Route path="services" element={<Navigate to="/comment-ca-marche" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        )}
      </Suspense>
    </>
  );
}
