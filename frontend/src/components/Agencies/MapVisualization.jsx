import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navigation, Plus, Minus, Layers } from "lucide-react";

// NOTICE: "export default" is required here!
export default function MapVisualization() {
  const [zoom, setZoom] = useState(1);

  return (
    <div className="relative flex-1 bg-slate-950 overflow-hidden h-[calc(100vh-80px)]">
      {/* Grid Background Simulation */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(#3b82f6 1px, transparent 1px)`,
          backgroundSize: `${20 * zoom}px ${20 * zoom}px`,
        }}
      />

      {/* Radar Scan Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-blue-500/10 rounded-full animate-[spin_10s_linear_infinite]" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-blue-500/20 rounded-full" />
      </div>

      {/* Simulated Moving Units */}
      {[
        { x: 20, y: 30, color: "bg-blue-500", label: "P-104" },
        { x: 60, y: 45, color: "bg-rose-500", label: "F-09" },
        { x: 40, y: 70, color: "bg-emerald-500", label: "E-22" },
      ].map((dot, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{ left: `${dot.x}%`, top: `${dot.y}%` }}
          animate={{
            left: [`${dot.x}%`, `${dot.x + (Math.random() * 10 - 5)}%`],
            top: [`${dot.y}%`, `${dot.y + (Math.random() * 10 - 5)}%`],
          }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "mirror" }}
        >
          <div className="relative group cursor-pointer">
            <div
              className={`w-3 h-3 ${dot.color} rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)] z-10 relative`}
            />
            <div
              className={`absolute -inset-2 ${dot.color} opacity-20 rounded-full animate-ping`}
            />
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 px-2 py-1 rounded border border-slate-700 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
              {dot.label}
            </div>
          </div>
        </motion.div>
      ))}

      {/* Map Controls */}
      <div className="absolute bottom-8 right-8 flex flex-col gap-2">
        <button className="p-3 bg-slate-900 border border-slate-800 rounded-lg text-white hover:bg-slate-800 transition-colors">
          <Layers className="w-5 h-5" />
        </button>
        <button className="p-3 bg-slate-900 border border-slate-800 rounded-lg text-white hover:bg-slate-800 transition-colors">
          <Navigation className="w-5 h-5" />
        </button>
        <div className="flex flex-col bg-slate-900 border border-slate-800 rounded-lg overflow-hidden mt-2">
          <button
            onClick={() => setZoom(Math.min(zoom + 0.5, 3))}
            className="p-3 hover:bg-slate-800 text-white border-b border-slate-800"
          >
            <Plus className="w-5 h-5" />
          </button>
          <button
            onClick={() => setZoom(Math.max(zoom - 0.5, 0.5))}
            className="p-3 hover:bg-slate-800 text-white"
          >
            <Minus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
