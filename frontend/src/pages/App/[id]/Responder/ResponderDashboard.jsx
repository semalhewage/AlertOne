import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Bell,
  MapPin,
  Navigation,
  Shield,
  Flame,
  Activity,
  Clock,
  CheckCircle2,
  Radio,
  ChevronRight,
  Phone,
  AlertTriangle,
  Loader2,
  Anchor,
} from "lucide-react";
import ResponderSidebar from "../../../../components/Responder/ResponderSidebar";
import { api } from "../../../../utils/api";
import socketService from "../../../../utils/socket";

export default function ResponderDashboard() {
  const { id } = useParams();
  const [status, setStatus] = useState("Available");
  const [responderData, setResponderData] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [stats, setStats] = useState({
    totalIncidents: 0,
    activeIncidents: 0,
    completedToday: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  useEffect(() => {
    fetchDashboardData();
    const socket = socketService.connect(id);

    socket.on("incident-created", handleIncidentUpdate);
    socket.on("incident-updated", handleIncidentUpdate);
    socket.on("incident-deleted", handleIncidentDeleted);

    const interval = setInterval(fetchDashboardData, 30000);

    return () => {
      socket.off("incident-created", handleIncidentUpdate);
      socket.off("incident-updated", handleIncidentUpdate);
      socket.off("incident-deleted", handleIncidentDeleted);
      clearInterval(interval);
    };
  }, [id]);

  const fetchDashboardData = async () => {
    try {
      
      const userData = await api.users.getById(id);
      setResponderData(userData);

      
      const responders = await api.responders.getAll();
      const myResponder = responders.find((r) => {
        
        const rUserId = r.userId?._id || r.userId;
        return String(rUserId) === String(id);
      });

      
      if (myResponder) {
        setStatus(myResponder.status || "Available");
        
        setResponderData((prev) => ({ ...prev, responderId: myResponder._id }));
      }

      
      const incidents = await api.incidents.getAll();

      
      
      const myIncidents = incidents.filter((inc) =>
        inc.assignedResponders?.some((r) => {
          const rId = r._id || r;
          return (
            String(rId) === String(id) ||
            String(rId) === String(myResponder?._id)
          );
        })
      );

      const activeIncidents = myIncidents.filter(
        (inc) => inc.status !== "Closed" && inc.status !== "Resolved"
      );

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const completedToday = myIncidents.filter((inc) => {
        const incDate = new Date(inc.updatedAt);
        return (
          (inc.status === "Closed" || inc.status === "Resolved") &&
          incDate >= today
        );
      }).length;

      setAssignments(activeIncidents);
      setStats({
        totalIncidents: myIncidents.length,
        activeIncidents: activeIncidents.length,
        completedToday: completedToday,
      });
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleIncidentUpdate = () => {
    fetchDashboardData();
  };

  const handleIncidentDeleted = () => {
    fetchDashboardData();
  };

  const handleStatusChange = async (newStatus) => {
    setIsUpdatingStatus(true);
    try {
      
      setStatus(newStatus);

      
      if (responderData?.responderId) {
        await api.responders.update(responderData.responderId, {
          status: newStatus,
        });
      } else {
        
        const responders = await api.responders.getAll();
        const myResponder = responders.find((r) => {
          const rUserId = r.userId?._id || r.userId;
          return String(rUserId) === String(id);
        });

        if (myResponder) {
          await api.responders.update(myResponder._id, { status: newStatus });
          
          setResponderData((prev) => ({
            ...prev,
            responderId: myResponder._id,
          }));
        } else {
          throw new Error("Responder profile not found. Please contact admin.");
        }
      }
    } catch (error) {
      console.error("Failed to update status:", error);
      alert(error.message || "Failed to update status");
      
      setStatus(status);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const getStatusColor = (s) => {
    switch (s) {
      case "Available":
      case "On Duty":
        return "bg-emerald-500 shadow-emerald-500/20";
      case "En Route":
      case "Deployed":
        return "bg-blue-500 shadow-blue-500/20";
      case "On Scene":
        return "bg-purple-500 shadow-purple-500/20";
      case "Busy":
        return "bg-orange-500 shadow-orange-500/20";
      case "Off Duty":
        return "bg-zinc-600 shadow-zinc-600/20";
      default:
        return "bg-zinc-500";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "Fire":
        return <Flame className="w-5 h-5 text-red-400" />;
      case "Police":
        return <Shield className="w-5 h-5 text-indigo-400" />;
      case "Medical":
        return <Activity className="w-5 h-5 text-emerald-400" />;
      case "Coast Guard":
        return <Anchor className="w-5 h-5 text-cyan-400" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-orange-400" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Critical":
        return "text-red-400";
      case "High":
        return "text-orange-400";
      case "Medium":
        return "text-yellow-400";
      default:
        return "text-blue-400";
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = Math.floor((now - time) / 1000 / 60);

    if (diff < 1) return "Just now";
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <ResponderSidebar />

      <main className="flex-1 ml-64 p-6 lg:p-8">
        {}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              Responder Dashboard
            </h1>
            <p className="text-zinc-500 text-sm">
              {responderData?.name || "Responder"} • {responderData?.dept || ""}{" "}
              Department •{" "}
              <span className="text-emerald-500 font-bold">Online</span>
            </p>
          </div>
          <div className="flex gap-3">
            {}
            <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-xl">
              <p className="text-xs text-zinc-500">Active Assignments</p>
              <p className="text-2xl font-bold text-white">
                {stats.activeIncidents}
              </p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {}
          <div className="space-y-6">
            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4">
                Current Status
              </h2>

              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`w-4 h-4 rounded-full animate-pulse ${
                    getStatusColor(status).split(" ")[0]
                  }`}
                />
                <span className="text-2xl font-bold text-white">{status}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {["Available", "En Route", "On Scene", "Off Duty"].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(s)}
                    disabled={isUpdatingStatus}
                    className={`py-3 px-4 rounded-xl text-sm font-bold transition-all border ${
                      status === s
                        ? `${getStatusColor(s)} text-white border-transparent`
                        : "bg-zinc-950 text-zinc-500 border-zinc-800 hover:border-zinc-600 hover:text-white"
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4">
                Performance Today
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400 text-sm">Total Incidents</span>
                  <span className="text-2xl font-bold text-white">
                    {stats.totalIncidents}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400 text-sm">Active Now</span>
                  <span className="text-2xl font-bold text-orange-400">
                    {stats.activeIncidents}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400 text-sm">Completed Today</span>
                  <span className="text-2xl font-bold text-emerald-400">
                    {stats.completedToday}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Radio className="w-5 h-5 text-red-500 animate-pulse" /> Active
              Assignments
            </h2>

            {assignments.length > 0 ? (
              assignments.map((inc) => (
                <div
                  key={inc._id}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative overflow-hidden group hover:border-zinc-700 transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    {}
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 shrink-0">
                        {getTypeIcon(inc.type)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-xl font-bold text-white">
                            {inc.description || `${inc.type} Emergency`}
                          </h3>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2 text-zinc-300">
                            <MapPin className="w-4 h-4 text-zinc-500" />{" "}
                            {inc.location?.address || "Location unavailable"}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-zinc-500">
                            Priority:{" "}
                            <span
                              className={`font-bold ${getPriorityColor(
                                inc.priority
                              )}`}
                            >
                              {inc.priority}
                            </span>
                            {" • "} Status: {inc.status}
                          </div>
                        </div>
                      </div>
                    </div>

                    {}
                    <div className="flex flex-col sm:flex-row gap-3 min-w-[200px]">
                      <Link
                        to={`/app/${id}/responder/incident/${inc._id}`}
                        className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 px-4 rounded-xl font-bold text-sm shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 transition-all"
                      >
                        View Details <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {}
                  <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Received:{" "}
                        {formatTimeAgo(inc.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-12 text-center">
                <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-zinc-800">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 opacity-50" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">All Clear</h3>
                <p className="text-zinc-500">
                  No active assignments. Stand by for dispatch.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
