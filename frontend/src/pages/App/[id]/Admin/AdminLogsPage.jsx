import React, { useState, useEffect } from "react";
import {
  Download,
  AlertTriangle,
  CheckCircle,
  Info,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import AdminSidebar from "../../../../components/Admin/AdminSidebar";
import { api } from "../../../../utils/api";

export default function AdminLogsPage() {
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalLogs, setTotalLogs] = useState(0);

  const fetchLogs = async () => {
    try {
      setIsLoading(true);
      const data = await api.logs.getAll({ page, limit: 15 });
      setLogs(data.logs);
      setTotalPages(data.pagination.pages);
      setTotalLogs(data.pagination.total);
    } catch (error) {
      console.error("Failed to fetch logs:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [page]);

  const handleExport = () => {
    const url = api.logs.exportCSV();
    window.open(url, "_blank");
  };

  const getSeverityIcon = (sev) => {
    switch (sev) {
      case "Warning":
        return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case "Success":
        return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      case "Critical":
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      default:
        return <Info className="w-4 h-4 text-blue-500" />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">System Audit Logs</h1>
            <p className="text-zinc-500 text-sm">
              Read-only view of system events. Total: {totalLogs}
            </p>
          </div>
          <button
            onClick={handleExport}
            className="bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>

        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden">
          {isLoading ? (
            <div className="p-12 flex justify-center text-zinc-500">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          ) : (
            <>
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
                  {logs.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="p-8 text-center text-zinc-500">
                        No logs found
                      </td>
                    </tr>
                  ) : (
                    logs.map((log) => (
                      <tr key={log._id} className="hover:bg-zinc-800/30">
                        <td className="p-4 font-mono text-zinc-400">
                          {formatDate(log.createdAt)}
                        </td>
                        <td className="p-4 flex items-center gap-2">
                          {getSeverityIcon(log.severity)} {log.severity}
                        </td>
                        <td className="p-4 text-white font-bold">
                          {log.user || "System"}
                        </td>
                        <td className="p-4 text-zinc-300">{log.action}</td>
                        <td className="p-4 font-mono text-zinc-500">
                          {log.targetEntity || "-"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              <div className="p-4 border-t border-zinc-800 flex justify-between items-center">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="p-2 hover:bg-zinc-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed text-zinc-400"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-sm text-zinc-500">
                  Page {page} of {totalPages}
                </span>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="p-2 hover:bg-zinc-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed text-zinc-400"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
