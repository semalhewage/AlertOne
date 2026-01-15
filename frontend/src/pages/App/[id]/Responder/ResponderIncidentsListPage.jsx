import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Search,
  MapPin,
  Clock,
  CheckCircle2,
  ChevronRight,
  Flame,
  Shield,
  Activity,
  Loader2,
  Anchor,
} from "lucide-react";
import ResponderSidebar from "../../../../components/Responder/ResponderSidebar";
import { api } from "../../../../utils/api";
import socketService from "../../../../utils/socket";

export default function ResponderIncidentsListPage() {
  const { id } = useParams();
  const [incidents, setIncidents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchIncidents();
    const socket = socketService.connect(id);

    socket.on("incident-created", handleIncidentUpdate);
    socket.on("incident-updated", handleIncidentUpdate);
    socket.on("incident-deleted", handleIncidentUpdate);

    return () => {
      socket.off("incident-created", handleIncidentUpdate);
      socket.off("incident-updated", handleIncidentUpdate);
      socket.off("incident-deleted", handleIncidentUpdate);
    };
  }, [id]);

  const fetchIncidents = async () => {
    try {
      setIsLoading(true);
      const [allIncidents, allResponders] = await Promise.all([
        api.incidents.getAll(),
        api.responders.getAll(),
      ]);

      
      const myResponder = allResponders.find(
        (r) => String(r.userId?._id || r.userId) === String(id)
      );

      if (!myResponder) {
        setIncidents([]);
        return;
      }

      
      const myIncidents = allIncidents.filter((inc) =>
        inc.assignedResponders?.some((r) => {
          const rId = r._id || r;
          return (
            String(rId) === String(myResponder._id) ||
            String(rId) === String(id)
          );
        })
      );

      setIncidents(myIncidents);
    } catch (error) {
      console.error("Failed to fetch incidents:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleIncidentUpdate = () => {
    fetchIncidents();
  };

  const filteredIncidents = incidents.filter((inc) => {
    const matchesFilter =
      filter === "All" ||
      (filter === "Active"
        ? ["Dispatched", "On Scene", "En Route", "In Progress"].includes(
            inc.status
          )
        : ["Completed", "Closed", "Resolved"].includes(inc.status));

    const matchesSearch =
      (inc.location?.address || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (inc.description || "").toLowerCase().includes(search.toLowerCase()) ||
      inc.type.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Dispatched":
      case "En Route":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "On Scene":
      case "In Progress":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20";
      case "Completed":
      case "Resolved":
      case "Closed":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      default:
        return "bg-zinc-800 text-zinc-400 border-zinc-700";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "Fire":
        return <Flame className="w-5 h-5 text-red-400" />;
      case "Police":
        return <Shield className="w-5 h-5 text-indigo-400" />;
      case "Medical":
        return <Activity className="w-5 h-5 text-emerald-400" />;
      case "Coast Guard":
        return <Anchor className="w-5 h-5 text-cyan-400" />;
      default:
        return <Activity className="w-5 h-5 text-blue-400" />;
    }
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      Critical: "bg-red-500/10 text-red-400 border-red-500/20",
      High: "bg-orange-500/10 text-orange-400 border-orange-500/20",
      Medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      Low: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    };
    return colors[priority] || colors.Medium;
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = Math.floor((now - time) / 1000 / 60);

    if (diff < 1) return "Just now";
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex">
        <ResponderSidebar />
        <main className="flex-1 ml-64 p-12 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <ResponderSidebar />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        {}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">My Incidents</h1>
            <p className="text-zinc-500 text-sm">
              {filteredIncidents.length}{" "}
              {filter === "All" ? "total" : filter.toLowerCase()} assignments
            </p>
          </div>

          {}
          <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800 w-fit">
            {["All", "Active", "Completed"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  filter === f
                    ? "bg-zinc-800 text-white shadow-sm"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search by location, description, or type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
          />
        </div>

        {}
        <div className="space-y-3">
          {filteredIncidents.length > 0 ? (
            filteredIncidents.map((inc) => (
              <Link
                key={inc._id}
                to={`/app/${id}/responder/incident/${inc._id}`}
              >
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 hover:border-zinc-700 hover:bg-zinc-900 transition-all group relative overflow-hidden">
                  <div className="flex justify-between items-center relative z-10">
                    <div className="flex items-center gap-4 flex-1">
                      <div
                        className={`p-3 rounded-xl border ${getPriorityBadge(
                          inc.priority
                        )}`}
                      >
                        {getTypeIcon(inc.type)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-white text-base mb-1 truncate">
                          {inc.description || `${inc.type} Emergency`}
                        </h3>
                        <div className="flex items-center gap-3 text-sm text-zinc-500 flex-wrap">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {inc.location?.address || "Unknown location"}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />{" "}
                            {formatTimeAgo(inc.createdAt)}
                          </span>
                          <span>•</span>
                          <span
                            className={`font-bold ${
                              inc.priority === "Critical"
                                ? "text-red-400"
                                : "text-orange-400"
                            }`}
                          >
                            {inc.priority}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(
                          inc.status
                        )}`}
                      >
                        {inc.status}
                      </span>
                      <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="text-center py-12 text-zinc-500 bg-zinc-900/30 border border-zinc-800 rounded-2xl">
              <CheckCircle2 className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>No incidents found</p>
              <p className="text-sm mt-2">
                {filter !== "All"
                  ? `Try changing your filter`
                  : `You have no assigned incidents`}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
