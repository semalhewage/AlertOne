import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Search,
  CheckCircle2,
  Circle,
  Clock,
  MapPin,
  ShieldAlert,
  Truck,
  Phone,
  ArrowLeft,
  Info,
  Siren,
  Loader2,
} from "lucide-react";

// 1. Status Configuration
const STATUS_STEPS = [
  { id: "received", label: "Request Received", desc: "System processing" },
  { id: "dispatched", label: "Units Dispatched", desc: "Responders notified" },
  { id: "en_route", label: "En Route", desc: "Unit moving to location" },
  { id: "on_scene", label: "On Scene", desc: "Responders arrived" },
  { id: "resolved", label: "Resolved", desc: "Emergency closed" },
];

export default function EmergencyTrackingPage() {
  // UI State
  const [viewState, setViewState] = useState("search"); // 'search' | 'searching' | 'result'
  const [searchId, setSearchId] = useState("");
  const [error, setError] = useState(null);

  // Data State
  const [incident, setIncident] = useState(null);

  // 2. Simulate Fetching Data
  const handleTrack = (e) => {
    e.preventDefault();
    if (!searchId) return;

    setViewState("searching");
    setError(null);

    // SIMULATION: Network Delay
    setTimeout(() => {
      // Mock Data Response
      setIncident({
        id: searchId.toUpperCase(),
        type: "Medical Emergency",
        service: "Ambulance Service",
        timestamp: "Today, 10:23 AM",
        location: "124 Main Street, Downtown",
        locationConfirmed: true,
        currentStatusIndex: 1, // Starts at "Dispatched"
        updates: [
          {
            time: "10:23 AM",
            msg: "Emergency request received via Web Portal.",
          },
          { time: "10:25 AM", msg: "Location verified by GPS." },
          { time: "10:26 AM", msg: "Dispatch center assigned Unit A-42." },
        ],
      });
      setViewState("result");
    }, 1500);
  };

  // 3. Simulate WebSocket Live Updates (Demo Purpose)
  useEffect(() => {
    if (viewState === "result" && incident && incident.currentStatusIndex < 3) {
      const timer = setTimeout(() => {
        setIncident((prev) => ({
          ...prev,
          currentStatusIndex: prev.currentStatusIndex + 1, // Advance status
          updates: [
            {
              time: "Just now",
              msg: "Status updated: Responders are En Route.",
            },
            ...prev.updates,
          ],
        }));
      }, 6000); // After 6 seconds, simulate a status change
      return () => clearTimeout(timer);
    }
  }, [viewState, incident]);

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 p-6 flex flex-col items-center">
      {/* Header / Nav Back */}
      <header className="w-full max-w-2xl flex items-center justify-between mb-12">
        <Link
          to="/"
          className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs text-zinc-500 uppercase tracking-widest">
            Live Updates Active
          </span>
        </div>
      </header>

      <main className="w-full max-w-2xl">
        {/* VIEW 1: Search Input */}
        <AnimatePresence mode="wait">
          {viewState !== "result" && (
            <motion.div
              key="search-container"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center mt-10 md:mt-20"
            >
              <div className="w-20 h-20 bg-zinc-900 rounded-3xl border border-zinc-800 flex items-center justify-center mx-auto mb-8 shadow-2xl">
                <Search className="w-10 h-10 text-zinc-400" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                Track Emergency
              </h1>
              <p className="text-zinc-500 mb-10 max-w-md mx-auto leading-relaxed">
                Enter the Tracking ID provided after your report submission to
                view real-time status updates from dispatch.
              </p>

              <form
                onSubmit={handleTrack}
                className="relative max-w-md mx-auto"
              >
                <input
                  type="text"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  placeholder="#REQ-0000"
                  className="w-full bg-zinc-900/50 border border-zinc-800 text-white pl-6 pr-32 py-4 rounded-2xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-700 text-lg font-mono uppercase tracking-wider"
                  disabled={viewState === "searching"}
                />
                <button
                  type="submit"
                  disabled={viewState === "searching" || !searchId}
                  className="absolute right-2 top-2 bottom-2 bg-white text-zinc-950 px-6 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {viewState === "searching" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Track"
                  )}
                </button>
              </form>
            </motion.div>
          )}

          {/* VIEW 2: Status Dashboard */}
          {viewState === "result" && incident && (
            <motion.div
              key="result-dashboard"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* SECTION 1: Summary Header */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <Siren className="w-24 h-24 text-blue-500" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <span className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1 block">
                        Active Incident
                      </span>
                      <h2 className="text-3xl font-bold text-white mb-1">
                        {incident.type}
                      </h2>
                      <p className="text-zinc-400 text-sm">
                        {incident.service}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-zinc-600 text-xs font-mono mb-1">
                        TRACKING ID
                      </p>
                      <p className="text-xl font-mono font-bold text-white tracking-widest">
                        {incident.id}
                      </p>
                    </div>
                  </div>

                  {/* SECTION 3: Location */}
                  <div className="flex items-center gap-3 bg-zinc-950/50 border border-zinc-800/50 p-3 rounded-xl w-fit">
                    <div className="p-2 bg-blue-500/10 rounded-lg">
                      <MapPin className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-zinc-200 text-sm font-medium">
                        {incident.location}
                      </p>
                      {incident.locationConfirmed && (
                        <p className="text-emerald-500 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Location
                          Confirmed
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* SECTION 2: Timeline Status (Spans 2 cols) */}
                <div className="md:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8">
                  <h3 className="text-white font-bold mb-8 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-zinc-500" />
                    Live Status
                  </h3>

                  <div className="relative pl-4 space-y-8">
                    {/* Vertical Connecting Line */}
                    <div className="absolute left-[27px] top-3 bottom-6 w-0.5 bg-zinc-800" />

                    {STATUS_STEPS.map((step, index) => {
                      const isCompleted = index <= incident.currentStatusIndex;
                      const isCurrent = index === incident.currentStatusIndex;

                      return (
                        <motion.div
                          key={step.id}
                          initial={false}
                          animate={{ opacity: isCompleted ? 1 : 0.4 }}
                          className="relative flex items-start gap-6"
                        >
                          {/* Circle Indicator */}
                          <div
                            className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors duration-500 ${
                              isCurrent
                                ? "bg-blue-600 border-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]"
                                : isCompleted
                                ? "bg-zinc-900 border-blue-600"
                                : "bg-zinc-950 border-zinc-800"
                            }`}
                          >
                            {isCompleted && (
                              <div
                                className={`w-2 h-2 rounded-full ${
                                  isCurrent
                                    ? "bg-white animate-pulse"
                                    : "bg-blue-600"
                                }`}
                              />
                            )}
                          </div>

                          {/* Text */}
                          <div
                            className={`${
                              isCurrent ? "scale-105 origin-left" : ""
                            } transition-transform duration-500`}
                          >
                            <h4
                              className={`font-bold text-lg leading-none mb-1 ${
                                isCurrent ? "text-white" : "text-zinc-400"
                              }`}
                            >
                              {step.label}
                            </h4>
                            <p className="text-zinc-600 text-xs">{step.desc}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Column: Safety & Updates */}
                <div className="space-y-6">
                  {/* SECTION 6: Safety Instructions */}
                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                      <ShieldAlert className="w-5 h-5 text-zinc-500" />
                      Instructions
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex gap-3 text-sm text-zinc-400">
                        <span className="text-blue-500 font-bold">•</span>
                        Stay at the location if safe.
                      </li>
                      <li className="flex gap-3 text-sm text-zinc-400">
                        <span className="text-blue-500 font-bold">•</span>
                        Keep phone line open for dispatch.
                      </li>
                      <li className="flex gap-3 text-sm text-zinc-400">
                        <span className="text-blue-500 font-bold">•</span>
                        Do not block access roads.
                      </li>
                    </ul>
                    <div className="mt-6 pt-4 border-t border-zinc-800">
                      <p className="text-xs text-zinc-500 mb-2">
                        Situation worsening?
                      </p>
                      <button className="w-full py-2 bg-red-500/10 text-red-500 font-bold text-sm rounded-xl hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center gap-2">
                        <Phone className="w-4 h-4" />
                        Call Emergency Hotline
                      </button>
                    </div>
                  </div>

                  {/* SECTION 5: System Updates */}
                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                      <Info className="w-5 h-5 text-zinc-500" />
                      System Log
                    </h3>
                    <div className="space-y-3 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
                      {incident.updates.map((update, i) => (
                        <div key={i} className="text-xs">
                          <span className="text-zinc-500 font-mono">
                            {update.time}
                          </span>
                          <p className="text-zinc-300">{update.msg}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
