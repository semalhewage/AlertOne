import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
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
  AlertTriangle,
  ChevronRight,
  Phone,
} from "lucide-react";
import ResponderSidebar from "../../../../components/Responder/ResponderSidebar";

// --- Mock Data ---
const INITIAL_ASSIGNMENTS = [
  {
    id: "INC-302",
    type: "Fire",
    priority: "Critical",
    location: "Grand Hotel, 45 Queen St",
    time: "2m ago",
    status: "Dispatched",
    distance: "0.8 km",
  },
];

const SYSTEM_ALERTS = [
  {
    id: 1,
    type: "info",
    msg: "Shift update: Heavy traffic on Main St bridge.",
    time: "10:00 AM",
  },
];

export default function ResponderDashboard() {
  const [status, setStatus] = useState("Available"); // Available | Busy | En Route | On Scene
  const [assignments, setAssignments] = useState(INITIAL_ASSIGNMENTS);
  const [alerts, setAlerts] = useState(SYSTEM_ALERTS);

  // SIMULATION: Receive new assignment after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      const newAssign = {
        id: "INC-305",
        type: "Medical",
        priority: "High",
        location: "124 Park Ave",
        time: "Just now",
        status: "Dispatched",
        distance: "1.2 km",
        isNew: true,
      };
      setAssignments((prev) => [newAssign, ...prev]);
      // Play sound sound effect here in real app
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    // In real app: Emit websocket event 'responder_status_updated'
  };

  const getStatusColor = (s) => {
    switch (s) {
      case "Available":
        return "bg-emerald-500 shadow-emerald-500/20";
      case "En Route":
        return "bg-blue-500 shadow-blue-500/20";
      case "On Scene":
        return "bg-purple-500 shadow-purple-500/20";
      case "Busy":
        return "bg-orange-500 shadow-orange-500/20";
      default:
        return "bg-zinc-500";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "Fire":
        return <Flame className="w-5 h-5 text-red-400" />;
      case "Police":
        return <Shield className="w-5 h-5 text-blue-400" />;
      case "Medical":
        return <Activity className="w-5 h-5 text-emerald-400" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-orange-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <ResponderSidebar />

      <main className="flex-1 ml-64 p-6 lg:p-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              Responder Dashboard
            </h1>
            <p className="text-zinc-500 text-sm">
              Unit P-104 • Shift A •{" "}
              <span className="text-emerald-500">Online</span>
            </p>
          </div>
          <button className="bg-zinc-900 border border-zinc-800 p-3 rounded-full hover:bg-zinc-800 transition-colors relative">
            <Bell className="w-5 h-5 text-zinc-400" />
            {alerts.length > 0 && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-zinc-900" />
            )}
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN: Status & Alerts */}
          <div className="space-y-6">
            {/* 1. Status Panel */}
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
                {["Available", "En Route", "On Scene", "Busy"].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(s)}
                    className={`py-3 px-4 rounded-xl text-sm font-bold transition-all border ${
                      status === s
                        ? `${getStatusColor(s)} text-white border-transparent`
                        : "bg-zinc-950 text-zinc-500 border-zinc-800 hover:border-zinc-600 hover:text-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. System Messages */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4">
                Dispatch Alerts
              </h2>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="bg-zinc-950 border border-zinc-800 p-3 rounded-xl flex gap-3"
                  >
                    <div className="mt-1">
                      <Radio className="w-4 h-4 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm text-zinc-300">{alert.msg}</p>
                      <p className="text-xs text-zinc-500 mt-1">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Assigned Incidents (Spans 2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Radio className="w-5 h-5 text-red-500 animate-pulse" />
              Active Assignments
            </h2>

            <AnimatePresence>
              {assignments.length > 0 ? (
                assignments.map((inc) => (
                  <motion.div
                    key={inc.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`bg-zinc-900 border rounded-2xl p-6 relative overflow-hidden group transition-all ${
                      inc.isNew
                        ? "border-blue-500 shadow-lg shadow-blue-500/10"
                        : "border-zinc-800 hover:border-zinc-700"
                    }`}
                  >
                    {inc.isNew && (
                      <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl">
                        NEW ASSIGNMENT
                      </div>
                    )}

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      {/* Incident Info */}
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-3 rounded-xl bg-zinc-950 border border-zinc-800 shrink-0`}
                        >
                          {getTypeIcon(inc.type)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-xl font-bold text-white">
                              {inc.type} Emergency
                            </h3>
                            <span className="text-xs font-mono text-zinc-500">
                              {inc.id}
                            </span>
                          </div>

                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2 text-zinc-300">
                              <MapPin className="w-4 h-4 text-zinc-500" />
                              {inc.location}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-zinc-500">
                              <Navigation className="w-3 h-3" />
                              {inc.distance} away • Priority:{" "}
                              <span className="text-red-400 font-bold">
                                {inc.priority}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col sm:flex-row gap-3 min-w-[200px]">
                        <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 px-4 rounded-xl font-bold text-sm shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 transition-all">
                          <Navigation className="w-4 h-4" />
                          Start GPS
                        </button>
                        <Link
                          to={`/responder/incident/${inc.id}`}
                          className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
                        >
                          Details
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>

                    {/* Footer Stats */}
                    <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Received: {inc.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Status:{" "}
                          {inc.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-zinc-400">
                        <Phone className="w-3 h-3" /> Dispatch: CH-1
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-zinc-800">
                    <CheckCircle2 className="w-8 h-8 text-emerald-500 opacity-50" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    All Clear
                  </h3>
                  <p className="text-zinc-500">
                    No active assignments. Stand by for dispatch.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
