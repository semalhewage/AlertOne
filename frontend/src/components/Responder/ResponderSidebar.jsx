import React, { useState, useEffect } from "react";
import { Link, useLocation, useParams, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Clock,
  User,
  Settings,
  LogOut,
  Siren,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";

export default function ResponderSidebar() {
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
    if (!name) return "U";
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
      path: `/app/${id}/responder/dashboard`,
    },
    {
      icon: Siren,
      label: "My Incidents",
      path: `/app/${id}/responder/incidents`,
    },
    {
      icon: MessageSquare,
      label: "Messages",
      path: `/app/${id}/responder/messages`,
    },
    { icon: Clock, label: "History", path: `/app/${id}/responder/history` },
    { icon: User, label: "Profile", path: `/app/${id}/responder/profile` },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col h-screen fixed left-0 top-0 z-50">
      <div className="h-20 flex items-center px-6 border-b border-zinc-800 bg-zinc-900/50">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 p-1.5 rounded-lg shadow-lg shadow-emerald-500/20">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-white text-sm tracking-tight">
              AlertOne
            </h1>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">
              Responder
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {MENU_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-emerald-600/10 text-emerald-400 border border-emerald-600/20"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900"
              }`}
            >
              <item.icon
                className={`w-5 h-5 ${
                  isActive ? "text-emerald-500" : "text-zinc-500"
                }`}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-800 bg-zinc-900/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-600 border border-emerald-500 flex items-center justify-center text-xs font-bold text-white">
              {getInitials(user?.name)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">
                {user?.name || "Responder"}
              </p>
              <p className="text-xs text-zinc-500 truncate">
                {user?.role || "Responder"}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full mt-4 flex items-center justify-center gap-2 text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 py-3 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Go Off Duty
        </button>
      </div>
    </aside>
  );
}
