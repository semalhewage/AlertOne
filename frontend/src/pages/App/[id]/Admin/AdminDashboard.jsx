import React, { useState, useEffect } from "react";
import {
  Siren,
  Users,
  Truck,
  Activity,
  Shield,
  Flame,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Loader2,
  RefreshCw,
  Server,
  Anchor,
} from "lucide-react";
import AdminSidebar from "../../../../components/Admin/AdminSidebar";
import { api } from "../../../../utils/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalIncidents: 0,
    activeIncidents: 0,
    totalUsers: 0,
    totalResponders: 0,
    totalVehicles: 0,
    availableVehicles: 0,
  });
  const [recentIncidents, setRecentIncidents] = useState([]);
  const [departmentStats, setDepartmentStats] = useState({
    Police: 0,
    Fire: 0,
    Medical: 0,
    "Coast Guard": 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const data = await api.dashboard.getStats();

      setStats(data.stats);
      setDepartmentStats(data.departmentStats);
      setRecentIncidents(data.urgentIncidents); 
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getIncidentIcon = (type) => {
    const lowerType = (type || "").toLowerCase();
    if (lowerType.includes("fire")) return Flame;
    if (lowerType.includes("medical")) return Activity;
    if (lowerType.includes("police")) return Shield;
    if (lowerType.includes("coast")) return Anchor;
    return AlertTriangle;
  };

  const getIncidentColor = (type) => {
    const lowerType = (type || "").toLowerCase();
    if (lowerType.includes("fire"))
      return "bg-red-500/10 text-red-500 border-red-500/20";
    if (lowerType.includes("medical"))
      return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    if (lowerType.includes("police"))
      return "bg-indigo-500/10 text-indigo-500 border-indigo-500/20";
    if (lowerType.includes("coast"))
      return "bg-cyan-500/10 text-cyan-500 border-cyan-500/20";
    return "bg-orange-500/10 text-orange-500 border-orange-500/20";
  };

  const getTimeSince = (date) => {
    if (!date) return "Just now";
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const StatCard = ({ label, value, icon: IconComp, color, trend }) => (
    <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl hover:border-zinc-700 transition-all">
      <div className="flex justify-between mb-4">
        <div
          className={`p-3 rounded-xl bg-zinc-950 border border-zinc-800 ${color}`}
        >
          <IconComp className="w-6 h-6" />
        </div>
        {trend && (
          <div
            className={`flex items-center gap-1 text-xs font-bold ${
              trend > 0 ? "text-emerald-500" : "text-red-500"
            }`}
          >
            {trend > 0 ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      <p className="text-sm text-zinc-500 mt-1">{label}</p>
    </div>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
        <AdminSidebar />
        <main className="flex-1 ml-64 p-8 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-violet-500 animate-spin mx-auto mb-4" />
            <p className="text-zinc-500">Loading dashboard...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        {}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              System Command Center
            </h1>
            <p className="text-zinc-500">
              Real-time system overview and analytics
            </p>
          </div>
          <button
            onClick={fetchDashboardData}
            className="p-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-colors"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            label="Active Incidents"
            value={stats.activeIncidents}
            icon={Siren}
            color="text-red-400"
            trend={5}
          />
          <StatCard
            label="Total Users"
            value={stats.totalUsers}
            icon={Users}
            color="text-emerald-400"
            trend={8}
          />
          <StatCard
            label="Total Responders"
            value={stats.totalResponders}
            icon={Shield}
            color="text-blue-400"
            trend={3}
          />
          <StatCard
            label="Available Vehicles"
            value={`${stats.availableVehicles}/${stats.totalVehicles}`}
            icon={Truck}
            color="text-violet-400"
          />
        </div>

        <div className="grid grid-cols-12 gap-6">
          {}
          <div className="col-span-12 lg:col-span-5 bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-violet-500" />
              Department Strength
            </h2>
            <div className="space-y-4">
              {[
                {
                  name: "Police",
                  count: departmentStats.Police,
                  color: "bg-indigo-500",
                  icon: Shield,
                },
                {
                  name: "Fire",
                  count: departmentStats.Fire,
                  color: "bg-red-500",
                  icon: Flame,
                },
                {
                  name: "Medical",
                  count: departmentStats.Medical,
                  color: "bg-emerald-500",
                  icon: Activity,
                },
                {
                  name: "Coast Guard",
                  count: departmentStats["Coast Guard"],
                  color: "bg-cyan-500",
                  icon: Anchor,
                },
              ].map((dept) => (
                <div
                  key={dept.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${dept.color} bg-opacity-10`}
                    >
                      <dept.icon
                        className={`w-4 h-4 ${dept.color.replace(
                          "bg-",
                          "text-"
                        )}`}
                      />
                    </div>
                    <span className="text-zinc-300 font-medium">
                      {dept.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-white">
                      {dept.count}
                    </span>
                    <div className="w-24 bg-zinc-800 rounded-full h-2">
                      <div
                        className={`${dept.color} h-2 rounded-full`}
                        style={{
                          width: `${Math.min(
                            (dept.count / stats.totalResponders) * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {}
          <div className="col-span-12 lg:col-span-3 bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Server className="w-5 h-5 text-emerald-500" />
              System Health
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-zinc-400 text-sm">Database</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-emerald-400 font-bold text-sm">
                    Online
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-400 text-sm">API Status</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-emerald-400 font-bold text-sm">
                    Operational
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-400 text-sm">WebSocket</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-emerald-400 font-bold text-sm">
                    Connected
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-zinc-800">
                <span className="text-zinc-400 text-sm">Total Incidents</span>
                <span className="text-white font-bold">
                  {stats.totalIncidents}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-400 text-sm">Response Rate</span>
                <span className="text-emerald-400 font-bold">98.2%</span>
              </div>
            </div>
          </div>

          {}
          <div className="col-span-12 lg:col-span-4 bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <h2 className="text-lg font-bold text-white">High Priority</h2>
              </div>
              <span className="text-xs px-2 py-1 bg-red-500/10 text-red-400 rounded-full font-bold">
                {recentIncidents.length}
              </span>
            </div>
            <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
              {recentIncidents.length === 0 ? (
                <p className="text-center text-zinc-500 py-8">
                  No critical incidents
                </p>
              ) : (
                recentIncidents.map((incident) => {
                  const IncidentIcon = getIncidentIcon(incident.type);
                  return (
                    <div
                      key={incident._id}
                      className="flex items-start gap-3 p-3 bg-zinc-900/50 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-colors"
                    >
                      <div
                        className={`p-2 rounded-lg border ${getIncidentColor(
                          incident.type
                        )}`}
                      >
                        <IncidentIcon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-white text-sm truncate">
                          {incident.type}
                        </h4>
                        <p className="text-xs text-zinc-500 truncate">
                          {incident.location?.address || "Unknown location"}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={`text-xs px-2 py-0.5 rounded ${
                              incident.status === "On Scene"
                                ? "bg-orange-500/10 text-orange-400"
                                : "bg-blue-500/10 text-blue-400"
                            }`}
                          >
                            {incident.status}
                          </span>
                          <span className="text-xs text-zinc-600">
                            {getTimeSince(incident.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
