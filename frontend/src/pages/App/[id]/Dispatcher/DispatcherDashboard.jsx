import React, { useState, useEffect, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Bell,
  Siren,
  Radio,
  MapPin,
  Clock,
  Truck,
  Flame,
  Activity,
  AlertOctagon,
  Loader2,
  Shield,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";
import { api } from "../../../../utils/api";
import socketService from "../../../../utils/socket";

const StatCard = ({ title, value, icon: Icon, colorClass }) => (
  <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl flex items-center justify-between group hover:border-zinc-600 transition-colors">
    <div>
      <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">
        {title}
      </p>
      <p className="text-3xl font-bold text-white mt-1">{value ?? 0}</p>
    </div>
    <div className={`p-3 rounded-xl ${colorClass}`}>
      <Icon className="w-6 h-6" />
    </div>
  </div>
);

export default function DispatcherDashboard() {
  const { id } = useParams();
  const [stats, setStats] = useState({
    activeIncidents: 0,
    availableUnits: 0,
    pendingReports: 0,
    avgResponseTime: "0m",
  });
  const [urgentIncidents, setUrgentIncidents] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = useCallback(async () => {
    try {
      setError(null);
      const [dashboardData, alertsData] = await Promise.all([
        api.dashboard.getStats(),
        api.dashboard.getAlerts(),
      ]);

      if (dashboardData?.stats) {
        setStats(dashboardData.stats);
      }
      setUrgentIncidents(dashboardData?.urgentIncidents || []);
      setAlerts(alertsData?.alerts || []);
    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
      setError(err.message || "Failed to load dashboard data");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000);

    const socket = socketService.connect(id);

    const handleIncidentCreated = () => fetchDashboardData();
    const handleIncidentUpdated = () => fetchDashboardData();
    const handleIncidentDeleted = () => fetchDashboardData();

    socket.on("incident-created", handleIncidentCreated);
    socket.on("incident-updated", handleIncidentUpdated);
    socket.on("incident-deleted", handleIncidentDeleted);

    return () => {
      clearInterval(interval);
      socket.off("incident-created", handleIncidentCreated);
      socket.off("incident-updated", handleIncidentUpdated);
      socket.off("incident-deleted", handleIncidentDeleted);
    };
  }, [id, fetchDashboardData]);

  const getServiceIcon = (type) => {
    if (!type) return AlertOctagon;
    const lowerType = type.toLowerCase();
    if (lowerType.includes("fire")) return Flame;
    if (lowerType.includes("medical")) return Activity;
    if (lowerType.includes("police")) return Shield;
    return AlertOctagon;
  };

  const getServiceColor = (type) => {
    if (!type) return "bg-orange-500/10 text-orange-500";
    const lowerType = type.toLowerCase();
    if (lowerType.includes("fire")) return "bg-red-500/10 text-red-500";
    if (lowerType.includes("medical")) return "bg-blue-500/10 text-blue-500";
    if (lowerType.includes("police")) return "bg-indigo-500/10 text-indigo-500";
    return "bg-orange-500/10 text-orange-500";
  };

  const getAlertColor = (type) => {
    switch (type) {
      case "critical":
        return "bg-red-500/5 border-red-500/20 text-red-400";
      case "urgent":
        return "bg-orange-500/5 border-orange-500/20 text-orange-400";
      case "warning":
        return "bg-yellow-500/5 border-yellow-500/20 text-yellow-400";
      default:
        return "bg-blue-500/5 border-blue-500/20 text-blue-400";
    }
  };

  const getTimeAgo = (date) => {
    if (!date) return "Just now";
    try {
      const seconds = Math.floor((new Date() - new Date(date)) / 1000);
      if (seconds < 60) return "Just now";
      if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
      if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
      return `${Math.floor(seconds / 86400)}d ago`;
    } catch {
      return "Just now";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
        <DispatcherSidebar />
        <main className="flex-1 ml-64 p-8 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-4" />
            <p className="text-zinc-500">Loading dashboard...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <DispatcherSidebar />
      <main className="flex-1 ml-64 p-8">
        {}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              Command Center
            </h1>
            <p className="text-zinc-500">
              Center ID: {id} • System Status: {error ? "Error" : "Operational"}
            </p>
          </div>
        </header>

        {}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {}
        <div>
          {}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard
              title="Active Incidents"
              value={stats.activeIncidents}
              icon={Siren}
              colorClass="bg-red-500/10 text-red-500"
            />
            <StatCard
              title="Available Units"
              value={stats.availableUnits}
              icon={Truck}
              colorClass="bg-emerald-500/10 text-emerald-500"
            />
            <StatCard
              title="Pending Reports"
              value={stats.pendingReports}
              icon={Radio}
              colorClass="bg-blue-500/10 text-blue-500"
            />
            <StatCard
              title="Avg Response"
              value={stats.avgResponseTime}
              icon={Clock}
              colorClass="bg-yellow-500/10 text-yellow-500"
            />
          </div>

          <div className="grid grid-cols-12 gap-6">
            {}
            <div className="col-span-12 lg:col-span-8 bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6">
              <h3 className="font-bold text-white mb-6 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />{" "}
                Urgent Incidents
              </h3>
              <div className="space-y-4">
                {urgentIncidents.length === 0 ? (
                  <div className="text-center text-zinc-500 py-8">
                    No urgent incidents at this time
                  </div>
                ) : (
                  urgentIncidents.map((incident, index) => {
                    const ServiceIcon = getServiceIcon(incident.type);
                    return (
                      <div
                        key={incident._id || index}
                        className="flex items-center justify-between p-4 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`p-3 rounded-full ${getServiceColor(
                              incident.type
                            )}`}
                          >
                            <ServiceIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-bold text-white text-sm">
                              {incident.type || "Emergency"}
                            </h4>
                            <p className="text-xs text-zinc-500 flex items-center gap-2 mt-1">
                              <MapPin className="w-3 h-3" />
                              {incident.location?.address ||
                                incident.location ||
                                "Location not specified"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs text-zinc-500 font-mono">
                            {getTimeAgo(incident.createdAt)}
                          </span>
                          <Link
                            to={`/app/${id}/dispatcher/incidents/${incident._id}`}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-colors"
                          >
                            Manage
                          </Link>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6">
                <h3 className="font-bold text-white mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to={`/app/${id}/dispatcher/incidents`}
                    className="p-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-center transition-colors group"
                  >
                    <Siren className="w-6 h-6 mx-auto mb-2 text-red-500 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold text-white">
                      View Incidents
                    </span>
                  </Link>
                  <Link
                    to={`/app/${id}/dispatcher/map`}
                    className="p-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-center transition-colors group"
                  >
                    <MapPin className="w-6 h-6 mx-auto mb-2 text-emerald-500 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold text-white">
                      Live Map
                    </span>
                  </Link>
                </div>
              </div>

              {}
              <div className="space-y-3">
                {alerts.length === 0 ? (
                  <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl flex items-start gap-3">
                    <div className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <h4 className="text-emerald-400 font-bold text-sm">
                        All Systems Normal
                      </h4>
                      <p className="text-zinc-400 text-xs mt-1">
                        No alerts at this time.
                      </p>
                    </div>
                  </div>
                ) : (
                  alerts.map((alert, index) => (
                    <div
                      key={index}
                      className={`p-4 border rounded-xl flex items-start gap-3 ${getAlertColor(
                        alert.type
                      )}`}
                    >
                      <AlertOctagon className="w-5 h-5 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">{alert.title}</h4>
                        <p className="text-zinc-400 text-xs mt-1">
                          {alert.message}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
