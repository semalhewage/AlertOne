import React, { useState, useEffect } from "react";
import { Link, useLocation, useParams, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Truck,
  Settings,
  FileClock,
  LogOut,
  ShieldAlert,
  MapPin,
} from "lucide-react";

export default function AdminSidebar() {
  const location = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user from localStorage:", e);
      }
    }
  }, []);

  const getInitials = (name) => {
    if (!name) return "A";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const MENU_ITEMS = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      path: `/app/${id}/admin/dashboard`,
    },
    {
      icon: Users,
      label: "Users & Responders",
      path: `/app/${id}/admin/management`,
    },
    {
      icon: Truck,
      label: "Vehicles",
      path: `/app/${id}/admin/vehicles`,
    },
    {
      icon: Settings,
      label: "Services",
      path: `/app/${id}/admin/services`,
    },
    {
      icon: FileClock,
      label: "Audit Logs",
      path: `/app/${id}/admin/logs`,
    },
    {
      icon: MapPin,
      label: "Live Map",
      path: `/app/${id}/admin/map`,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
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
            Admin Panel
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

      <div className="p-4 border-t border-zinc-800 bg-zinc-900/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-violet-600 border border-violet-500 flex items-center justify-center text-xs font-bold text-white">
            {getInitials(user?.name)}
          </div>
          <div className="overflow-hidden flex-1">
            <p className="text-sm font-medium text-white truncate">
              {user?.name || "Admin"}
            </p>
            <p className="text-xs text-zinc-500 truncate">
              {user?.role || "Administrator"}
            </p>
          </div>
        </div>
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
