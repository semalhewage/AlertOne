import React from "react";
import {
  FileClock,
  Search,
  Download,
  AlertTriangle,
  CheckCircle,
  Info,
} from "lucide-react";
import AdminSidebar from "../../../../components/Admin/AdminSidebar";

const LOGS = [
  {
    id: "LOG-992",
    time: "10:05 AM",
    user: "Admin Sys",
    action: "User Created",
    target: "USR-005",
    severity: "Info",
  },
  {
    id: "LOG-991",
    time: "10:02 AM",
    user: "Dispatcher JD",
    action: "Incident Created",
    target: "INC-302",
    severity: "Success",
  },
  {
    id: "LOG-990",
    time: "09:55 AM",
    user: "System",
    action: "Auth Failure",
    target: "192.168.1.55",
    severity: "Warning",
  },
];

export default function AdminLogsPage() {
  const getSeverityIcon = (sev) => {
    switch (sev) {
      case "Warning":
        return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case "Success":
        return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      default:
        return <Info className="w-4 h-4 text-blue-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">System Audit Logs</h1>
            <p className="text-zinc-500 text-sm">
              Read-only view of system events.
            </p>
          </div>
          <button className="bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>

        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-900/50 text-zinc-500 font-bold uppercase text-xs border-b border-zinc-800">
              <tr>
                <th className="p-4">Time</th>
                <th className="p-4">Severity</th>
                <th className="p-4">User</th>
                <th className="p-4">Action</th>
                <th className="p-4">Target Entity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-zinc-800/30">
                  <td className="p-4 font-mono text-zinc-400">{log.time}</td>
                  <td className="p-4 flex items-center gap-2">
                    {getSeverityIcon(log.severity)} {log.severity}
                  </td>
                  <td className="p-4 text-white font-bold">{log.user}</td>
                  <td className="p-4 text-zinc-300">{log.action}</td>
                  <td className="p-4 font-mono text-zinc-500">{log.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
