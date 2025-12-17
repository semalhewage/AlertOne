import React from "react";
import {
  Siren,
  Users,
  Server,
  Activity,
  Shield,
  Flame,
  AlertTriangle,
} from "lucide-react";
import AdminSidebar from "../../../../components/Admin/AdminSidebar";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        <h1 className="text-2xl font-bold text-white mb-8">
          System Command Center
        </h1>

        {/* 1. System Health Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            {
              label: "Active Incidents",
              val: 12,
              icon: Siren,
              color: "text-blue-400",
            },
            {
              label: "Total Users",
              val: 45,
              icon: Users,
              color: "text-emerald-400",
            },
            {
              label: "Server Status",
              val: "Online",
              icon: Server,
              color: "text-emerald-500",
            },
            {
              label: "System Load",
              val: "42%",
              icon: Activity,
              color: "text-violet-400",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl"
            >
              <div className="flex justify-between mb-4">
                <div
                  className={`p-3 rounded-xl bg-zinc-950 border border-zinc-800 ${stat.color}`}
                >
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
              <p className="text-3xl font-bold text-white">{stat.val}</p>
              <p className="text-sm text-zinc-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* 2. Critical Incidents (Supervisor View) */}
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden mb-8">
          <div className="p-6 border-b border-zinc-800 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <h2 className="text-lg font-bold text-white">
              Critical Escalations
            </h2>
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-red-500/10 text-red-500 rounded-lg">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white">
                    INC-302: Grand Hotel Fire
                  </h4>
                  <p className="text-xs text-red-400 font-bold">
                    Duration: 45m • Reason: Multiple Trapment
                  </p>
                </div>
              </div>
              <button className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-lg">
                Authorize Air Support
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white">INC-305: Bank Heist</h4>
                  <p className="text-xs text-red-400 font-bold">
                    Duration: 12m • Reason: Officer Down
                  </p>
                </div>
              </div>
              <button className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-lg">
                Authorize SWAT
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
