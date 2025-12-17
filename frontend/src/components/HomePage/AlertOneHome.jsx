import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldAlert,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Server,
  ArrowRight,
  BellRing,
  XCircle,
} from "lucide-react";

const ALERTS = [
  {
    id: 1,
    type: "critical",
    message: "High latency detected on US-East-1",
    timestamp: "Just now",
    icon: AlertTriangle,
    color: "text-rose-500",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
  },
  {
    id: 2,
    type: "success",
    message: "Microservice 'Auth-v2' deployment complete",
    timestamp: "2s ago",
    icon: CheckCircle2,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    id: 3,
    type: "warning",
    message: "CPU utilization approaching 85%",
    timestamp: "5s ago",
    icon: Activity,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    id: 4,
    type: "info",
    message: "Automated backup snapshot created",
    timestamp: "12s ago",
    icon: Server,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    id: 5,
    type: "error",
    message: "Failed login attempt: Admin Portal",
    timestamp: "18s ago",
    icon: XCircle,
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
  },
];

export default function AlertOneHome() {
  // Initialize with exactly 3 items
  const [visibleAlerts, setVisibleAlerts] = useState(ALERTS.slice(0, 3));
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        const nextIndex = (prev + 1) % ALERTS.length;
        const newAlert = { ...ALERTS[nextIndex], id: Date.now() };

        // LOGIC: Add new alert to top, remove the last one (keep size at 3)
        setVisibleAlerts((current) => {
          const updated = [newAlert, ...current];
          if (updated.length > 3) {
            updated.pop(); // Remove the oldest item
          }
          return updated;
        });

        return nextIndex;
      });
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Column: Text Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/30 border border-rose-900/50 text-rose-400 text-xs font-medium mb-6"
          >
            <ShieldAlert className="w-3 h-3" />
            AlertOne Intelligence
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Stay ahead of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-amber-400">
              critical incidents
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg mb-8 leading-relaxed max-w-lg"
          >
            AlertOne aggregates system health data, security logs, and
            performance metrics into a unified command center. React to issues
            before they impact your users with real-time push notifications.
          </motion.p>

          <Link to="/operations">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-slate-950 font-bold rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-2"
            >
              Explore Monitoring
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </div>

        {/* Right Column: Fixed Height Live Feed */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950 z-20 pointer-events-none" />

          {/* Added h-[400px] to fix height and prevent page growth */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/50 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-semibold text-slate-300">
                  Live System Feed
                </span>
              </div>
              <BellRing className="w-4 h-4 text-slate-500" />
            </div>

            <div className="flex-1 overflow-hidden relative">
              <div className="absolute inset-x-0 top-0 space-y-4">
                <AnimatePresence mode="popLayout" initial={false}>
                  {visibleAlerts.map((alert) => (
                    <motion.div
                      key={alert.id}
                      layout
                      initial={{ opacity: 0, x: 50, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{
                        opacity: 0,
                        scale: 0.9,
                        filter: "blur(4px)",
                        transition: { duration: 0.3 },
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                      className={`p-4 rounded-xl border ${alert.border} ${alert.bg} relative group`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-2 rounded-lg bg-slate-950/30 ${alert.color}`}
                        >
                          <alert.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                            <h4
                              className={`font-semibold text-sm ${alert.color}`}
                            >
                              {alert.type.toUpperCase()}
                            </h4>
                            <span className="text-xs text-slate-400 font-mono">
                              {alert.timestamp}
                            </span>
                          </div>
                          <p className="text-slate-300 text-sm line-clamp-1">
                            {alert.message}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full bg-slate-800/30 rounded-2xl border border-slate-800" />
        </div>
      </div>
    </section>
  );
}
