import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

const services = [
  { name: "Authentication API", status: "operational", uptime: "99.99%" },
  { name: "Payment Gateway", status: "operational", uptime: "100%" },
  { name: "Search Indexing", status: "degraded", uptime: "98.50%" },
  { name: "Image Processing", status: "operational", uptime: "99.95%" },
  { name: "WebSocket Stream", status: "operational", uptime: "99.99%" },
  { name: "Backup Systems", status: "maintenance", uptime: "—" },
];

export default function ServiceStatus() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-full">
      <h3 className="text-lg font-bold text-white mb-6">Service Status</h3>
      <div className="space-y-4">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-800/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              {service.status === "operational" && (
                <CheckCircle className="w-5 h-5 text-emerald-500" />
              )}
              {service.status === "degraded" && (
                <AlertCircle className="w-5 h-5 text-amber-500" />
              )}
              {service.status === "maintenance" && (
                <XCircle className="w-5 h-5 text-slate-500" />
              )}
              <span className="text-sm font-medium text-slate-200">
                {service.name}
              </span>
            </div>
            <div className="text-right">
              <div
                className={`text-xs font-semibold uppercase ${
                  service.status === "operational"
                    ? "text-emerald-400"
                    : service.status === "degraded"
                    ? "text-amber-400"
                    : "text-slate-500"
                }`}
              >
                {service.status}
              </div>
              <div className="text-xs text-slate-500">
                {service.uptime} uptime
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
