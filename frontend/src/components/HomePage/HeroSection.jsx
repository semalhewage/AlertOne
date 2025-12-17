import React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  MapPin,
  Radio,
  Stethoscope,
  Flame,
  Siren,
  ArrowRight,
} from "lucide-react";

const HeroSection = () => {
  return (
    <div className="relative min-h-[90vh] bg-slate-950 flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(30,58,138,0.15),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Live Incident Coordination
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
            Unified Command <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Real-Time Response
            </span>
          </h1>

          <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
            The central nervous system for modern emergency services. Connecting
            citizens, dispatchers, and responders in a single sub-second latency
            network.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="group relative bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-red-900/20 transition-all overflow-hidden">
              <span className="relative z-10 flex items-center gap-3">
                REPORT EMERGENCY
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="px-8 py-4 rounded-xl font-semibold text-slate-300 border border-slate-800 hover:bg-slate-800 hover:text-white transition-all">
              View Live Map
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative hidden lg:block"
        >
          <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-2xl blur-lg opacity-20" />
          <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-500" />
                Dispatcher View
              </h3>
              <div className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-400 font-mono">
                LIVE
              </div>
            </div>

            <div className="space-y-3">
              {[
                {
                  type: "Cardiac Arrest",
                  icon: Stethoscope,
                  color: "text-red-400",
                  bg: "bg-red-500/10",
                },
                {
                  type: "Structural Fire",
                  icon: Flame,
                  color: "text-orange-400",
                  bg: "bg-orange-500/10",
                },
                {
                  type: "Traffic Collision",
                  icon: Siren,
                  color: "text-blue-400",
                  bg: "bg-blue-500/10",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-slate-950/50 p-4 rounded-lg border border-slate-800 flex items-center gap-4"
                >
                  <div className={`p-2 rounded-lg ${item.bg}`}>
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">
                      {item.type}
                    </div>
                    <div className="text-slate-500 text-xs">
                      Sector 4 • Unit En Route
                    </div>
                  </div>
                  <div className="ml-auto text-xs font-mono text-emerald-500">
                    -00:0{i + 2}:14
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <div className="flex gap-4">
                <div className="h-24 w-24 bg-slate-700 rounded-lg flex items-center justify-center">
                  <MapPin className="text-slate-500" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="h-2 w-3/4 bg-slate-700 rounded" />
                  <div className="h-2 w-1/2 bg-slate-700 rounded" />
                  <div className="flex gap-2 mt-4">
                    <div className="h-8 w-20 bg-blue-600 rounded" />
                    <div className="h-8 w-20 bg-slate-700 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
