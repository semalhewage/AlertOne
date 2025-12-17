import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Siren,
  Radio, // [FIX] Added this import
  MapPin,
  Clock,
  MoreHorizontal,
  Phone,
  Truck,
  Shield,
  Flame,
  Activity,
  CheckCircle2,
  AlertOctagon,
} from "lucide-react";
// Ensure this path is correct! It assumes DispatcherDashboard is in src/pages/Dispatcher/
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";

// --- Mock Data Generators ---
const INCOMING_REQUESTS = [
  {
    id: "REQ-9921",
    type: "Medical",
    severity: "high",
    location: "42 Wallaby Way",
    time: "Just now",
    status: "received",
  },
  {
    id: "REQ-9920",
    type: "Fire",
    severity: "critical",
    location: "Industrial Zone B",
    time: "2m ago",
    status: "received",
  },
  {
    id: "REQ-9919",
    type: "Police",
    severity: "medium",
    location: "Central Park",
    time: "5m ago",
    status: "processing",
  },
];

const ACTIVE_INCIDENTS = [
  {
    id: "INC-302",
    type: "Fire",
    location: "Grand Hotel",
    units: ["F-10", "F-12"],
    status: "On Scene",
  },
  {
    id: "INC-301",
    type: "Medical",
    location: "Highway 401",
    units: ["A-44"],
    status: "En Route",
  },
];

export default function DispatcherDashboard() {
  const [requests, setRequests] = useState(INCOMING_REQUESTS);
  const [incidents, setIncidents] = useState(ACTIVE_INCIDENTS);

  useEffect(() => {
    const interval = setInterval(() => {
      const types = ["Medical", "Police", "Fire", "Coast Guard"];
      const locs = ["Downtown", "North Sector", "West End", "Harbor Point"];
      const newReq = {
        id: `REQ-${Math.floor(Math.random() * 10000)}`,
        type: types[Math.floor(Math.random() * types.length)],
        severity: Math.random() > 0.7 ? "critical" : "high",
        location: locs[Math.floor(Math.random() * locs.length)],
        time: "Just now",
        status: "received",
        isNew: true,
      };

      setRequests((prev) => [newReq, ...prev]);

      setTimeout(() => {
        setRequests((current) =>
          current.map((r) => (r.id === newReq.id ? { ...r, isNew: false } : r))
        );
      }, 3000);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <DispatcherSidebar />

      {/* Main Content Area */}
      <main className="flex-1 ml-64 p-8">
        {/* Header Section */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              Command Center
            </h1>
            <p className="text-zinc-500 text-sm">
              Real-time Operations Dashboard • System Status:{" "}
              <span className="text-emerald-500 font-bold">ONLINE</span>
            </p>
          </div>
          <div className="flex gap-4">
            <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-lg flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs font-bold text-zinc-300">
                  LIVE FEED
                </span>
              </div>
              <div className="h-4 w-px bg-zinc-800" />
              <button className="text-zinc-400 hover:text-white">
                <Bell className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Section 3: Resource Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Police Units",
              val: "12/15",
              icon: Shield,
              color: "text-blue-400",
            },
            {
              label: "Fire Engines",
              val: "4/8",
              icon: Flame,
              color: "text-red-400",
            },
            {
              label: "Ambulances",
              val: "6/10",
              icon: Activity,
              color: "text-emerald-400",
            },
            {
              label: "Pending Requests",
              val: requests.length,
              icon: AlertOctagon,
              color: "text-orange-400",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex items-center justify-between"
            >
              <div>
                <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-white mt-1">{stat.val}</p>
              </div>
              <div className={`p-3 bg-zinc-950 rounded-lg ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* Section 1: Live Emergency Feed */}
          <div className="col-span-12 lg:col-span-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Radio className="w-5 h-5 text-red-500" />
                Incoming Emergencies
              </h2>
              <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-1 rounded-md">
                Auto-updating
              </span>
            </div>

            <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden min-h-[500px]">
              <div className="grid grid-cols-12 gap-4 p-4 border-b border-zinc-800 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                <div className="col-span-2">Time</div>
                <div className="col-span-2">Type</div>
                <div className="col-span-4">Location</div>
                <div className="col-span-2">Priority</div>
                <div className="col-span-2 text-right">Action</div>
              </div>

              <div className="divide-y divide-zinc-800/50">
                <AnimatePresence>
                  {requests.map((req) => (
                    <motion.div
                      key={req.id}
                      initial={{
                        opacity: 0,
                        x: -20,
                        backgroundColor: "rgba(239, 68, 68, 0.1)",
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        backgroundColor: req.isNew
                          ? "rgba(239, 68, 68, 0.1)"
                          : "transparent",
                      }}
                      exit={{ opacity: 0, height: 0 }}
                      className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-zinc-800/30 transition-colors group"
                    >
                      <div className="col-span-2 text-sm text-zinc-400 flex items-center gap-2">
                        {req.isNew && (
                          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                        )}
                        {req.time}
                      </div>
                      <div className="col-span-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border ${
                            req.type === "Fire"
                              ? "bg-red-500/10 text-red-400 border-red-500/20"
                              : req.type === "Police"
                              ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                              : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          }`}
                        >
                          {req.type === "Fire" ? (
                            <Flame className="w-3 h-3" />
                          ) : req.type === "Police" ? (
                            <Shield className="w-3 h-3" />
                          ) : (
                            <Activity className="w-3 h-3" />
                          )}
                          {req.type}
                        </span>
                      </div>
                      <div className="col-span-4 text-sm text-white font-medium truncate">
                        <MapPin className="w-3 h-3 inline mr-1 text-zinc-500" />
                        {req.location}
                      </div>
                      <div className="col-span-2">
                        <span
                          className={`text-xs font-bold uppercase ${
                            req.severity === "critical"
                              ? "text-red-500"
                              : req.severity === "high"
                              ? "text-orange-500"
                              : "text-yellow-500"
                          }`}
                        >
                          {req.severity}
                        </span>
                      </div>
                      <div className="col-span-2 flex justify-end gap-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-3 py-1.5 rounded-md font-medium">
                          Dispatch
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Section 2: Active Incidents */}
          <div className="col-span-12 lg:col-span-4">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Siren className="w-5 h-5 text-blue-500" />
              Active Incidents
            </h2>

            <div className="space-y-4">
              {incidents.map((inc) => (
                <div
                  key={inc.id}
                  className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl hover:border-zinc-700 transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-white">{inc.id}</h3>
                      <p className="text-xs text-zinc-500">
                        {inc.type} • {inc.location}
                      </p>
                    </div>
                    <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2 py-1 rounded uppercase border border-emerald-500/20">
                      {inc.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    {inc.units.map((u) => (
                      <span
                        key={u}
                        className="text-xs bg-zinc-950 text-zinc-400 px-2 py-1 rounded border border-zinc-800"
                      >
                        {u}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs py-2 rounded-lg font-medium transition-colors">
                      View Map
                    </button>
                    <button className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs py-2 rounded-lg font-medium transition-colors">
                      Logs
                    </button>
                  </div>
                </div>
              ))}

              {/* Alert System Card */}
              <div className="mt-8 p-4 bg-orange-500/5 border border-orange-500/20 rounded-xl">
                <div className="flex items-start gap-3">
                  <AlertOctagon className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-orange-400 font-bold text-sm">
                      System Alert
                    </h4>
                    <p className="text-zinc-400 text-xs mt-1">
                      High call volume in North Sector. Recommend routing
                      overflow to secondary units.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
