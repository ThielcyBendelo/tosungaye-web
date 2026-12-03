import React, { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  HeartHandshake,
  LayoutDashboard,
  Wallet,
  Smartphone,
  BarChart3,
  MessageSquare,
  UserCheck,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { path: "/dashboard", label: "Audit & Cagnottes", icon: LayoutDashboard },
    { path: "/dashboard/finance", label: "Trésorerie & Commissions", icon: Wallet },
    { path: "/dashboard/payments", label: "Décaissements & Opérateurs", icon: Smartphone },
    { path: "/dashboard/analytics", label: "Impact & Investisseurs", icon: BarChart3 },
    { path: "/dashboard/messages", label: "Support Bénéficiaires", icon: MessageSquare },
    { path: "/dashboard/profile", label: "Compte Admin", icon: UserCheck },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-neutral-50 text-tosunga-black">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 bg-tosunga-black text-tosunga-white border-r border-neutral-800 fixed inset-y-0 left-0 z-30">
        {/* Logo */}
        <div className="h-20 px-6 flex items-center gap-3 border-b border-neutral-800">
          <div className="bg-tosunga-green text-tosunga-white p-2 rounded-xl">
            <HeartHandshake size={24} />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight">
              Tosunga<span className="text-tosunga-green">Ye</span>
            </span>
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
              Admin RDC
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  isActive
                    ? "bg-tosunga-green text-tosunga-white shadow-md"
                    : "text-neutral-400 hover:text-tosunga-white hover:bg-neutral-900"
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions bas de sidebar */}
        <div className="p-4 border-t border-neutral-800 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs font-bold py-3 rounded-xl border border-neutral-800 transition-colors"
          >
            <ExternalLink size={15} className="text-tosunga-green" /> Voir le site public
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 text-red-400 hover:bg-red-950/40 text-xs font-bold py-3 rounded-xl transition-colors cursor-pointer"
          >
            <LogOut size={15} /> Déconnexion
          </button>
        </div>
      </aside>

      {/* En-tête Mobile Admin */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-tosunga-black text-tosunga-white px-4 flex items-center justify-between z-40 border-b border-neutral-800">
        <div className="flex items-center gap-2">
          <HeartHandshake size={22} className="text-tosunga-green" />
          <span className="font-extrabold text-lg">
            Tosunga<span className="text-tosunga-green">Ye</span> Admin
          </span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg bg-neutral-900 text-tosunga-white"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Menu Mobile Admin */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-tosunga-black text-tosunga-white pt-20 px-4 pb-6 flex flex-col justify-between">
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-bold ${
                    isActive ? "bg-tosunga-green text-tosunga-white" : "bg-neutral-900 text-neutral-300"
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <button
            onClick={handleLogout}
            className="w-full py-3.5 rounded-xl bg-red-950/60 text-red-400 font-bold text-sm flex items-center justify-center gap-2"
          >
            <LogOut size={16} /> Déconnexion
          </button>
        </div>
      )}

      {/* Contenu principal */}
      <div className="flex-1 lg:pl-72 pt-16 lg:pt-0">
        <Outlet />
      </div>
    </div>
  );
}
