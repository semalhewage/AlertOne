import React from "react";
import { Link, useLocation, useParams, useNavigate } from "react-router-dom"; // 1. Added useNavigate
import {
  LayoutDashboard,
  Users,
  Truck,
  Siren,
  Settings,
  FileClock,
  LogOut,
  ShieldAlert,
} from "lucide-react";

export default function AdminSidebar() {
  const location = useLocation();
  const { id } = useParams();
  const navigate = useNavigate(); // 2. Initialize navigate hook

  const MENU_ITEMS = [
    {
      icon: LayoutDashboard,
      label: "HQ Overview",
      path: `/app/${id}/admin/dashboard`,
    },
    { icon: Users, label: "User Management", path: `/app/${id}/admin/users` },
    {
      icon: Truck,
      label: "Vehicle Registry",
      path: `/app/${id}/admin/vehicles`,
    },
    {
      icon: Siren,
      label: "Responder Units",
      path: `/app/${id}/admin/responders`,
    },
    {
      icon: Settings,
      label: "Service Config",
      path: `/app/${id}/admin/services`,
    },
    { icon: FileClock, label: "Audit Logs", path: `/app/${id}/admin/logs` },
  ];

  // 3. Define the logout handler
  const handleLogout = () => {
    // Clear your auth tokens
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Redirect to login
    navigate("/login");
  };

  return (
    <aside className="w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col h-screen fixed left-0 top-0 z-50">
      <div className="h-20 flex items-center px-6 border-b border-zinc-800 bg-zinc-900/50 gap-3">
        <div className="bg-violet-600 p-1.5 rounded-lg shadow-lg">
          <ShieldAlert className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-white text-sm">AlertOne</h1>
          <p className="text-[10px] text-zinc-500 font-bold uppercase">
            Command HQ
          </p>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {MENU_ITEMS.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              location.pathname === item.path
                ? "bg-violet-600/10 text-violet-400 border border-violet-600/20"
                : "text-zinc-400 hover:text-white hover:bg-zinc-900"
            }`}
          >
            <item.icon
              className={`w-4 h-4 ${
                location.pathname === item.path
                  ? "text-violet-500"
                  : "text-zinc-500"
              }`}
            />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        {/* 4. Attached onClick handler */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 text-xs font-medium text-red-400 hover:bg-red-500/10 py-2 rounded-lg transition-colors"
        >
          <LogOut className="w-3 h-3" /> Sign Out
        </button>
      </div>
    </aside>
  );
}
