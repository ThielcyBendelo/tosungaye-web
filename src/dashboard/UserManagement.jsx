import React, { useState } from "react";
import {
  Users,
  Search,
  ShieldCheck,
  UserCheck,
  Ban,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldAlert,
} from "lucide-react";

const INITIAL_USERS = [
  {
    id: "USR-101",
    fullName: "Nono Kimbangu",
    email: "admin@tosungaye.cd",
    phone: "+243 81 000 0000",
    city: "Kinshasa",
    role: "admin",
    kycStatus: "verified",
    isActive: true,
    campaignsCount: 0,
    donationsTotal: "450 $",
  },
  {
    id: "USR-102",
    fullName: "Patience Mukendi",
    email: "patience.m@gmail.com",
    phone: "+243 81 452 9011",
    city: "Kinshasa",
    role: "user",
    kycStatus: "pending",
    isActive: true,
    campaignsCount: 1,
    donationsTotal: "0 $",
  },
  {
    id: "USR-103",
    fullName: "Dr. Christian Ilunga",
    email: "c.ilunga@tosungaye.cd",
    phone: "+243 99 340 1122",
    city: "Lubumbashi",
    role: "verifier",
    kycStatus: "verified",
    isActive: true,
    campaignsCount: 0,
    donationsTotal: "120 $",
  },
  {
    id: "USR-104",
    fullName: "Sarah Mbuyi",
    email: "sarah.mbuyi@diaspora.eu",
    phone: "+33 6 45 88 12 00",
    city: "Paris (Diaspora)",
    role: "user",
    kycStatus: "verified",
    isActive: true,
    campaignsCount: 0,
    donationsTotal: "680 $",
  },
];

export default function UserManagement() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const handleVerifyKyc = (id) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, kycStatus: "verified" } : u))
    );
  };

  const handleRoleChange = (id, newRole) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, role: newRole } : u))
    );
  };

  const toggleBanUser = (id) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, isActive: !u.isActive } : u))
    );
  };

  const filteredUsers = users.filter((u) => {
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const matchesSearch =
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.phone.includes(search) ||
      u.city.toLowerCase().includes(search.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8 bg-neutral-50 min-h-screen text-tosunga-black">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-tosunga-green uppercase tracking-wider">
            Sécurité & Contrôle d'accès
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-tosunga-black mt-1">
            Gestion des Utilisateurs, Auditeurs & KYC
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Certifiez l'identité des demandeurs, gérez les auditeurs en province et protégez la plateforme contre la fraude.
          </p>
        </div>

        <div className="bg-tosunga-black text-tosunga-white px-5 py-3 rounded-2xl flex items-center gap-3 self-start">
          <Users size={20} className="text-tosunga-green" />
          <div>
            <p className="text-[10px] text-neutral-400 uppercase font-bold">Total inscrits</p>
            <p className="text-lg font-extrabold">{users.length} comptes</p>
          </div>
        </div>
      </div>

      {/* Filtres et Recherche */}
      <div className="bg-tosunga-white p-4 rounded-2xl border border-neutral-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-3 text-neutral-400" size={17} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom, téléphone (+243) ou ville..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-tosunga-green"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          {[
            { id: "all", label: "Tous" },
            { id: "user", label: "Donateurs & Demandeurs" },
            { id: "verifier", label: "Auditeurs Terrain" },
            { id: "admin", label: "Administrateurs" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setRoleFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                roleFilter === tab.id
                  ? "bg-tosunga-black text-tosunga-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tableau des Utilisateurs */}
      <div className="bg-tosunga-white rounded-3xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-[11px] font-bold uppercase text-neutral-500">
                <th className="py-4 px-5">Utilisateur & Contact</th>
                <th className="py-4 px-5">Ville / Zone</th>
                <th className="py-4 px-5">Vérification KYC</th>
                <th className="py-4 px-5">Rôle Plateforme</th>
                <th className="py-4 px-5 text-right">Actions Sécurité</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs">
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className={`transition-colors ${
                    user.isActive ? "hover:bg-neutral-50" : "bg-red-50/40 opacity-75"
                  }`}
                >
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-tosunga-black text-tosunga-green font-extrabold flex items-center justify-center shrink-0">
                        {user.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-tosunga-black flex items-center gap-1.5">
                          {user.fullName}
                          {!user.isActive && (
                            <span className="bg-red-100 text-red-700 text-[10px] px-2 py-0.5 rounded-full">
                              Suspendu
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-neutral-500 flex items-center gap-1 mt-0.5">
                          <Phone size={11} className="text-tosunga-green" /> {user.phone} • {user.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-5">
                    <span className="inline-flex items-center gap-1 font-semibold text-neutral-700">
                      <MapPin size={13} className="text-tosunga-green" /> {user.city}
                    </span>
                  </td>

                  <td className="py-4 px-5">
                    {user.kycStatus === "verified" ? (
                      <span className="inline-flex items-center gap-1 bg-tosunga-greenLight text-tosunga-green font-bold px-2.5 py-1 rounded-full">
                        <ShieldCheck size={14} /> Identité Vérifiée
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 font-bold px-2.5 py-1 rounded-full">
                        <ShieldAlert size={14} /> En attente KYC
                      </span>
                    )}
                  </td>

                  <td className="py-4 px-5">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-neutral-300 bg-white font-bold text-xs text-tosunga-black focus:outline-none focus:border-tosunga-green cursor-pointer"
                    >
                      <option value="user">Utilisateur standard</option>
                      <option value="verifier">Auditeur Terrain (Province)</option>
                      <option value="admin">Administrateur</option>
                    </select>
                  </td>

                  <td className="py-4 px-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {user.kycStatus !== "verified" && (
                        <button
                          onClick={() => handleVerifyKyc(user.id)}
                          className="px-3 py-1.5 rounded-xl bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle2 size={14} /> Certifier KYC
                        </button>
                      )}

                                            <button
                        onClick={() => toggleBanUser(user.id)}
                        className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 cursor-pointer ${
                          user.isActive
                            ? "bg-neutral-100 hover:bg-red-100 text-neutral-700 hover:text-red-700"
                            : "bg-tosunga-black text-tosunga-white"
                        }`}
                      >
                        {user.isActive ? (
                          <>
                            <Ban size={14} /> Suspendre
                          </>
                        ) : (
                          <>
                            <UserCheck size={14} className="text-tosunga-green" /> Réactiver
                          </>
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
