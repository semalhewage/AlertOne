import React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Server,
  Users,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const stats = [
  {
    label: "System Health",
    value: "98.2%",
    change: "+0.4%",
    trend: "up",
    icon: Activity,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    label: "Active Nodes",
    value: "1,240",
    change: "+12",
    trend: "up",
    icon: Server,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    label: "Active Sessions",
    value: "84.3k",
    change: "-2.1%",
    trend: "down",
    icon: Users,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    label: "Critical Alerts",
    value: "3",
    change: "+1",
    trend: "up",
    icon: AlertTriangle,
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
];

export default function StatsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="p-6 bg-slate-900 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors"
        >
          <div className="flex justify-between items-start mb-4">
            <div className={`p-2 rounded-lg ${stat.bg}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div
              className={`flex items-center text-xs font-medium ${
                stat.trend === "up" && stat.label !== "Critical Alerts"
                  ? "text-emerald-400"
                  : stat.label === "Critical Alerts" && stat.trend === "up"
                  ? "text-rose-400"
                  : "text-rose-400"
              }`}
            >
              {stat.change}
              {stat.trend === "up" ? (
                <ArrowUpRight className="w-3 h-3 ml-1" />
              ) : (
                <ArrowDownRight className="w-3 h-3 ml-1" />
              )}
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
          <p className="text-sm text-slate-400">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
