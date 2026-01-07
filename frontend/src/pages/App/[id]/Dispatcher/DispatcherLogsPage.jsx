import React, { useState, useEffect, useCallback } from "react";
import {
  Search,
  Download,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  Calendar,
  Clock,
  Loader2,
  RefreshCw,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";
import { api } from "../../../../utils/api";

export default function DispatcherLogsPage() {
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterSeverity, setFilterSeverity] = useState("All");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchLogs = useCallback(async () => {
    try {
      setIsLoading(true);
      const params = {
        limit: 50,
        page: pagination.page,
      };
      if (filterSeverity !== "All") {
        params.severity = filterSeverity;
      }
      if (debouncedSearch) {
        params.search = debouncedSearch;
      }
      
      const data = await api.logs.getAll(params);
      setLogs(data.logs || []);
      setPagination(data.pagination || { page: 1, pages: 1, total: 0 });
    } catch (error) {
      console.error("Failed to fetch logs:", error);
    } finally {
      setIsLoading(false);
    }
  }, [filterSeverity, debouncedSearch, pagination.page]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const handleExportCSV = () => {
    const exportUrl = api.logs.exportCSV({ severity: filterSeverity });
    window.open(exportUrl, '_blank');
  };

  const getTimeDisplay = (date) => {
    const logDate = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    let dateDisplay;
    if (logDate.toDateString() === today.toDateString()) {
      dateDisplay = "Today";
    } else if (logDate.toDateString() === yesterday.toDateString()) {
      dateDisplay = "Yesterday";
    } else {
      dateDisplay = logDate.toLocaleDateString();
    }

    const timeDisplay = logDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    return { dateDisplay, timeDisplay };
  };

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
        {}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              System Audit Logs
            </h1>
            <p className="text-zinc-500 text-sm">
              Review operational history and system alerts. {pagination.total} total logs.
            </p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={fetchLogs}
              className="bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} /> Refresh
            </button>
            <button 
              onClick={handleExportCSV}
              className="bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
          </div>
        </div>

        {}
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

        {}
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-zinc-800 bg-zinc-900/50 text-xs font-bold text-zinc-500 uppercase tracking-wider">
            <div className="col-span-2">Timestamp</div>
            <div className="col-span-1">Level</div>
            <div className="col-span-2">User</div>
            <div className="col-span-2">Action</div>
            <div className="col-span-5">Details</div>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
            </div>
          ) : logs.length === 0 ? (
            <div className="text-center py-16 text-zinc-500">
              <Info className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>No logs found</p>
            </div>
          ) : (
            <div className="divide-y divide-zinc-800/50">
              {logs.map((log) => {
                const { dateDisplay, timeDisplay } = getTimeDisplay(log.createdAt);
                return (
                  <div
                    key={log._id}
                    className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-zinc-800/30 transition-colors text-sm"
                  >
                    {}
                    <div className="col-span-2">
                      <div className="flex items-center gap-2 text-zinc-300 font-mono text-xs">
                        <Calendar className="w-3 h-3 text-zinc-600" /> {dateDisplay}
                      </div>
                      <div className="flex items-center gap-2 text-zinc-500 font-mono text-xs mt-1">
                        <Clock className="w-3 h-3 text-zinc-600" /> {timeDisplay}
                      </div>
                    </div>

                    {}
                    <div className="col-span-1">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center border ${getSeverityStyles(
                          log.severity
                        )}`}
                      >
                        {getSeverityIcon(log.severity)}
                      </div>
                    </div>

                    {}
                    <div className="col-span-2 flex items-center gap-2 text-zinc-300">
                      <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-500">
                        {log.user?.charAt(0) || 'S'}
                      </div>
                      {log.user || 'System'}
                    </div>

                    {}
                    <div className="col-span-2">
                      <span className="font-bold text-white">{log.action}</span>
                      <p className="text-xs text-zinc-500 font-mono mt-0.5">
                        {log._id?.slice(-8).toUpperCase()}
                      </p>
                    </div>

                    {}
                    <div className="col-span-5 text-zinc-400">{log.details}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {}
        {pagination.pages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setPagination(p => ({ ...p, page: Math.max(1, p.page - 1) }))}
              disabled={pagination.page === 1}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-zinc-900 text-zinc-400 border border-zinc-800 disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-zinc-500 text-sm">
              Page {pagination.page} of {pagination.pages}
            </span>
            <button
              onClick={() => setPagination(p => ({ ...p, page: Math.min(p.pages, p.page + 1) }))}
              disabled={pagination.page === pagination.pages}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-zinc-900 text-zinc-400 border border-zinc-800 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

