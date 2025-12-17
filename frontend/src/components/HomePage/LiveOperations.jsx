import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Siren, Navigation, AlertTriangle } from "lucide-react";

const IncidentRow = ({ type, location, time, severity }) => (
  <motion.div
    layout
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, scale: 0.95 }}
    className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 mb-3 hover:bg-slate-800 transition-colors cursor-pointer"
  >
    <div className="flex items-center gap-4">
      <div
        className={`p-2 rounded-lg ${
          severity === "High"
            ? "bg-red-500/20 text-red-500"
            : "bg-amber-500/20 text-amber-500"
        }`}
      >
        <Siren className="h-5 w-5" />
      </div>
      <div>
        <h4 className="text-white font-medium">{type}</h4>
        <p className="text-sm text-slate-400 flex items-center gap-1">
          <Navigation className="h-3 w-3" /> {location}
        </p>
      </div>
    </div>
    <div className="text-right">
      <span
        className={`text-xs font-bold px-2 py-1 rounded-full ${
          severity === "High"
            ? "bg-red-500 text-white"
            : "bg-amber-500 text-slate-900"
        }`}
      >
        {severity}
      </span>
      <p className="text-xs text-slate-500 mt-1">{time}</p>
    </div>
  </motion.div>
);

const LiveOperations = () => {
  const [incidents, setIncidents] = useState([
    {
      id: 1,
      type: "Structural Fire",
      location: "42 West District",
      time: "Now",
      severity: "High",
    },
    {
      id: 2,
      type: "Traffic Collision",
      location: "Hwy 101 NB",
      time: "2m ago",
      severity: "Medium",
    },
    {
      id: 3,
      type: "Medical Emergency",
      location: "Sector 7 Plaza",
      time: "5m ago",
      severity: "High",
    },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIncidents((prev) => {
        const newIncident = {
          id: Date.now(),
          type: ["Civil Disturbance", "Alarm Activation", "Suspicious Vehicle"][
            Math.floor(Math.random() * 3)
          ],
          location: `Sector ${Math.floor(Math.random() * 20)}`,
          time: "Now",
          severity: Math.random() > 0.5 ? "High" : "Medium",
        };
        return [newIncident, ...prev.slice(0, 3)];
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <h3 className="text-sm font-bold text-red-500 tracking-widest uppercase">
                Live Feed
              </h3>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Total Situational Awareness
            </h2>
            <p className="text-slate-400 mb-8 text-lg">
              Monitor incoming alerts, dispatch units via drag-and-drop, and
              maintain constant communication channels through a single pane of
              glass.
            </p>

            <div className="bg-slate-900 rounded-2xl border border-slate-700 p-6 min-h-[400px]">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-white font-semibold">Incoming Alerts</h3>
                <button className="text-xs text-blue-400 hover:text-blue-300">
                  View All Log
                </button>
              </div>
              <AnimatePresence mode="popLayout">
                {incidents.map((incident) => (
                  <IncidentRow key={incident.id} {...incident} />
                ))}
              </AnimatePresence>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-3xl overflow-hidden bg-slate-800 border border-slate-700 shadow-2xl"
          >
            <div className="absolute inset-0 opacity-40 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/0,0,2,0/800x600?access_token=YOUR_TOKEN')] bg-cover bg-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-64 h-64 border-2 border-red-500/30 rounded-full animate-ping absolute top-0 left-0" />
                <div className="w-64 h-64 border border-red-500/50 rounded-full flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
                  <AlertTriangle className="h-12 w-12 text-red-500" />
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-900 to-transparent">
              <div className="flex gap-4">
                <div className="flex-1 bg-slate-800/80 backdrop-blur-md p-4 rounded-xl border border-slate-700">
                  <p className="text-xs text-slate-400 uppercase">Unit 104</p>
                  <p className="text-white font-bold">En Route</p>
                </div>
                <div className="flex-1 bg-slate-800/80 backdrop-blur-md p-4 rounded-xl border border-slate-700">
                  <p className="text-xs text-slate-400 uppercase">ETA</p>
                  <p className="text-white font-bold">2 mins</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LiveOperations;
