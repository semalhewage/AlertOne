import React, { useState } from "react";
import {
  Search,
  Download,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  Calendar,
  User,
  Clock,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";

// --- Mock Data ---
const SYSTEM_LOGS = [
  {
    id: "LOG-9001",
    time: "10:42:15 AM",
    date: "Today",
    user: "Dispatcher JD",
    action: "Incident Created",
    details: "Created incident INC-302 (Fire) at Grand Hotel",
    severity: "Info",
  },
  {
    id: "LOG-9002",
    time: "10:45:00 AM",
    date: "Today",
    user: "System",
    action: "Auto-Dispatch",
    details: "Dispatched Units F-10, F-12 to INC-302",
    severity: "Success",
  },
  {
    id: "LOG-9003",
    time: "10:50:22 AM",
    date: "Today",
    user: "Officer Dan",
    action: "Status Update",
    details: "Unit P-20 marked as BUSY (Traffic Stop)",
    severity: "Info",
  },
  {
    id: "LOG-9004",
    time: "11:05:01 AM",
    date: "Today",
    user: "System",
    action: "Connection Lost",
    details: "Lost connection to GPS Tracker on Unit A-42",
    severity: "Warning",
  },
  {
    id: "LOG-9005",
    time: "11:05:15 AM",
    date: "Today",
    user: "System",
    action: "Reconnected",
    details: "Restored connection to GPS Tracker on Unit A-42",
    severity: "Success",
  },
  {
    id: "LOG-9006",
    time: "09:12:00 AM",
    date: "Yesterday",
    user: "Admin",
    action: "User Login",
    details: "Admin user logged in from IP 192.168.1.55",
    severity: "Info",
  },
  {
    id: "LOG-9007",
    time: "08:30:00 AM",
    date: "Yesterday",
    user: "System",
    action: "Backup",
    details: "Daily database backup failed due to storage limit",
    severity: "Critical",
  },
];

export default function DispatcherLogsPage() {
  const [filterSeverity, setFilterSeverity] = useState("All");
  const [search, setSearch] = useState("");

  const filteredLogs = SYSTEM_LOGS.filter((log) => {
    const matchesSev =
      filterSeverity === "All" || log.severity === filterSeverity;
    const matchesSearch =
      log.details.toLowerCase().includes(search.toLowerCase()) ||
      log.user.toLowerCase().includes(search.toLowerCase()) ||
      log.action.toLowerCase().includes(search.toLowerCase());
    return matchesSev && matchesSearch;
  });

  const getSeverityIcon = (sev) => {
    switch (sev) {
      case "Critical":
        return <XCircle className="w-4 h-4 text-red-500" />;
      case "Warning":
        return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case "Success":
        return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      default:
        return <Info className="w-4 h-4 text-blue-500" />;
    }
  };

  const getSeverityStyles = (sev) => {
    switch (sev) {
      case "Critical":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      case "Warning":
        return "bg-orange-500/10 text-orange-400 border-orange-500/20";
      case "Success":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      default:
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <DispatcherSidebar />

      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              System Audit Logs
            </h1>
            <p className="text-zinc-500 text-sm">
              Review operational history and system alerts.
            </p>
          </div>
          <button className="bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>

        {/* Toolbar */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl mb-6 flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search details, user, or action..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-600"
            />
          </div>
          <div className="flex items-center gap-2">
            {["All", "Info", "Success", "Warning", "Critical"].map((sev) => (
              <button
                key={sev}
                onClick={() => setFilterSeverity(sev)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  filterSeverity === sev
                    ? "bg-white text-zinc-950 border-white"
                    : "bg-zinc-950 text-zinc-500 border-zinc-800 hover:text-white"
                }`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-zinc-800 bg-zinc-900/50 text-xs font-bold text-zinc-500 uppercase tracking-wider">
            <div className="col-span-2">Timestamp</div>
            <div className="col-span-1">Level</div>
            <div className="col-span-2">User</div>
            <div className="col-span-2">Action</div>
            <div className="col-span-5">Details</div>
          </div>

          <div className="divide-y divide-zinc-800/50">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-zinc-800/30 transition-colors text-sm"
              >
                {/* Time */}
                <div className="col-span-2">
                  <div className="flex items-center gap-2 text-zinc-300 font-mono text-xs">
                    <Calendar className="w-3 h-3 text-zinc-600" /> {log.date}
                  </div>
                  <div className="flex items-center gap-2 text-zinc-500 font-mono text-xs mt-1">
                    <Clock className="w-3 h-3 text-zinc-600" /> {log.time}
                  </div>
                </div>

                {/* Level */}
                <div className="col-span-1">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center border ${getSeverityStyles(
                      log.severity
                    )}`}
                  >
                    {getSeverityIcon(log.severity)}
                  </div>
                </div>

                {/* User */}
                <div className="col-span-2 flex items-center gap-2 text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-500">
                    {log.user.charAt(0)}
                  </div>
                  {log.user}
                </div>

                {/* Action */}
                <div className="col-span-2">
                  <span className="font-bold text-white">{log.action}</span>
                  <p className="text-xs text-zinc-500 font-mono mt-0.5">
                    {log.id}
                  </p>
                </div>

                {/* Details */}
                <div className="col-span-5 text-zinc-400">{log.details}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
