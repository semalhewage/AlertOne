import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Shield, Truck, Siren, MapPin } from "lucide-react";

const units = [
  {
    id: "P-104",
    type: "Police",
    status: "Patrol",
    location: "Sector 4",
    battery: "84%",
  },
  {
    id: "E-22",
    type: "EMS",
    status: "Responding",
    location: "Downtown",
    battery: "92%",
  },
  {
    id: "F-09",
    type: "Fire",
    status: "Station",
    location: "HQ North",
    battery: "100%",
  },
  {
    id: "P-105",
    type: "Police",
    status: "Busy",
    location: "Sector 7",
    battery: "45%",
  },
  {
    id: "E-23",
    type: "EMS",
    status: "Idle",
    location: "Hospital General",
    battery: "78%",
  },
];

// NOTICE: "export default" is required here too!
export default function AgencySidebar() {
  const [filter, setFilter] = useState("All");

  return (
    <div className="w-full lg:w-96 bg-slate-900 border-r border-slate-800 flex flex-col h-[calc(100vh-80px)]">
      <div className="p-4 border-b border-slate-800">
        <h2 className="text-lg font-bold text-white mb-4">Active Units</h2>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search unit ID..."
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {["All", "Police", "Fire", "EMS"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                filter === type
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence>
          {units.map((unit) => (
            <motion.div
              key={unit.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-3 bg-slate-950/50 border border-slate-800 rounded-lg hover:border-blue-500/50 cursor-pointer group transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-md ${
                      unit.type === "Police"
                        ? "bg-blue-500/20 text-blue-400"
                        : unit.type === "Fire"
                        ? "bg-rose-500/20 text-rose-400"
                        : "bg-emerald-500/20 text-emerald-400"
                    }`}
                  >
                    {unit.type === "Police" ? (
                      <Shield className="w-4 h-4" />
                    ) : unit.type === "Fire" ? (
                      <Siren className="w-4 h-4" />
                    ) : (
                      <Truck className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{unit.id}</h4>
                    <span className="text-xs text-slate-500">{unit.type}</span>
                  </div>
                </div>
                <div
                  className={`w-2 h-2 rounded-full ${
                    unit.status === "Responding"
                      ? "bg-rose-500 animate-ping"
                      : unit.status === "Patrol"
                      ? "bg-emerald-500"
                      : "bg-slate-600"
                  }`}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 mt-2 pl-1">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {unit.location}
                </div>
                <span>Bat: {unit.battery}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
