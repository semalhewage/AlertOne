import React from "react";
import { motion } from "framer-motion";
import {
  AlertOctagon,
  Clock,
  MoreHorizontal,
  CheckCircle2,
} from "lucide-react";

const incidents = [
  {
    id: "INC-2024-001",
    title: "High Latency in US-East Region",
    status: "Investigating",
    severity: "High",
    time: "14 mins ago",
    team: "DevOps",
  },
  {
    id: "INC-2024-002",
    title: "API Rate Limiting Failure",
    status: "Monitoring",
    severity: "Medium",
    time: "2 hours ago",
    team: "Backend",
  },
  {
    id: "INC-2024-003",
    title: "Legacy Database Sync Timeout",
    status: "Resolved",
    severity: "Low",
    time: "5 hours ago",
    team: "Database",
  },
];

export default function ActiveIncidents() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <AlertOctagon className="w-5 h-5 text-rose-500" />
          Active Incidents
        </h3>
        <button className="text-sm text-blue-400 hover:text-blue-300">
          View History
        </button>
      </div>

      <div className="space-y-4">
        {incidents.map((inc, idx) => (
          <motion.div
            key={inc.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-4 rounded-lg bg-slate-950/50 border border-slate-800 hover:border-slate-700 transition-colors group"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    inc.severity === "High"
                      ? "bg-rose-500 animate-pulse"
                      : inc.severity === "Medium"
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                  }`}
                />
                <span className="text-xs font-mono text-slate-500">
                  {inc.id}
                </span>
              </div>
              <button className="text-slate-600 hover:text-white">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            <h4 className="text-sm font-semibold text-slate-200 mb-2 group-hover:text-blue-400 transition-colors">
              {inc.title}
            </h4>

            <div className="flex items-center justify-between text-xs">
              <span
                className={`px-2 py-1 rounded-full ${
                  inc.status === "Resolved"
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-blue-500/10 text-blue-400"
                }`}
              >
                {inc.status}
              </span>
              <div className="flex items-center gap-1 text-slate-500">
                <Clock className="w-3 h-3" />
                <span>{inc.time}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
