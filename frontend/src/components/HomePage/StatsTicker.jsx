import React from "react";
import { motion } from "framer-motion";
import { Activity, Radio, Users, Clock } from "lucide-react";

const StatItem = ({ icon: Icon, label, value, trend, color }) => (
  <div className="flex items-center gap-4 px-8 border-r border-slate-700/50 min-w-[240px]">
    <div className={`p-3 rounded-full bg-opacity-10 ${color.bg} ${color.text}`}>
      <Icon className="h-5 w-5" />
    </div>
    <div>
      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
        {label}
      </p>
      <div className="flex items-baseline gap-2">
        <h3 className="text-xl font-bold text-white">{value}</h3>
        <span
          className={`text-xs font-medium ${
            trend === "up" ? "text-green-400" : "text-red-400"
          }`}
        >
          {trend === "up" ? "↑" : "↓"}
        </span>
      </div>
    </div>
  </div>
);

const StatsTicker = () => {
  return (
    <div className="w-full bg-slate-900 border-y border-slate-800 py-6 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex"
        animate={{ x: [-20, -1000] }}
        transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
      >
        <div className="flex shrink-0">
          <StatItem
            icon={Activity}
            label="Active Incidents"
            value="42"
            trend="up"
            color={{ bg: "bg-red-500", text: "text-red-500" }}
          />
          <StatItem
            icon={Radio}
            label="Units Dispatched"
            value="18"
            trend="up"
            color={{ bg: "bg-blue-500", text: "text-blue-500" }}
          />
          <StatItem
            icon={Users}
            label="Available Personnel"
            value="156"
            trend="down"
            color={{ bg: "bg-emerald-500", text: "text-emerald-500" }}
          />
          <StatItem
            icon={Clock}
            label="Avg Response Time"
            value="4m 12s"
            trend="up"
            color={{ bg: "bg-amber-500", text: "text-amber-500" }}
          />
          <StatItem
            icon={Activity}
            label="System Load"
            value="24%"
            trend="up"
            color={{ bg: "bg-purple-500", text: "text-purple-500" }}
          />
        </div>

        <div className="flex shrink-0">
          <StatItem
            icon={Activity}
            label="Active Incidents"
            value="42"
            trend="up"
            color={{ bg: "bg-red-500", text: "text-red-500" }}
          />
          <StatItem
            icon={Radio}
            label="Units Dispatched"
            value="18"
            trend="up"
            color={{ bg: "bg-blue-500", text: "text-blue-500" }}
          />
          <StatItem
            icon={Users}
            label="Available Personnel"
            value="156"
            trend="down"
            color={{ bg: "bg-emerald-500", text: "text-emerald-500" }}
          />
          <StatItem
            icon={Clock}
            label="Avg Response Time"
            value="4m 12s"
            trend="up"
            color={{ bg: "bg-amber-500", text: "text-amber-500" }}
          />
          <StatItem
            icon={Activity}
            label="System Load"
            value="24%"
            trend="up"
            color={{ bg: "bg-purple-500", text: "text-purple-500" }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default StatsTicker;
