import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Filter,
  MapPin,
  Clock,
  ChevronRight,
  Shield,
  Flame,
  Activity,
  CheckCircle2,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import ResponderSidebar from "../../../../components/Responder/ResponderSidebar";

// --- Mock Data ---
const MY_INCIDENTS = [
  {
    id: "INC-305",
    type: "Medical",
    priority: "High",
    location: "124 Park Ave",
    status: "Dispatched",
    time: "10:45 AM",
    date: "Today",
  },
  {
    id: "INC-302",
    type: "Fire",
    priority: "Critical",
    location: "Grand Hotel",
    status: "On Scene",
    time: "10:23 AM",
    date: "Today",
  },
  {
    id: "INC-298",
    type: "Medical",
    priority: "Medium",
    location: "45 Elm St",
    status: "Completed",
    time: "09:15 AM",
    date: "Today",
  },
  {
    id: "INC-250",
    type: "Police",
    priority: "Low",
    location: "Central Station",
    status: "Completed",
    time: "14:30 PM",
    date: "Yesterday",
  },
  {
    id: "INC-245",
    type: "Fire",
    priority: "High",
    location: "Industrial Park",
    status: "Completed",
    time: "08:20 AM",
    date: "Yesterday",
  },
];

export default function ResponderIncidentsListPage() {
  const [filter, setFilter] = useState("Active"); // Active | Completed | All
  const [search, setSearch] = useState("");

  const filteredIncidents = MY_INCIDENTS.filter((inc) => {
    const matchesSearch =
      inc.location.toLowerCase().includes(search.toLowerCase()) ||
      inc.id.toLowerCase().includes(search.toLowerCase());

    if (filter === "All") return matchesSearch;
    if (filter === "Active")
      return (
        matchesSearch && inc.status !== "Completed" && inc.status !== "Resolved"
      );
    if (filter === "Completed")
      return (
        matchesSearch &&
        (inc.status === "Completed" || inc.status === "Resolved")
      );
    return matchesSearch;
  });

  const getTypeIcon = (type) => {
    switch (type) {
      case "Fire":
        return <Flame className="w-5 h-5 text-red-400" />;
      case "Police":
        return <Shield className="w-5 h-5 text-blue-400" />;
      case "Medical":
        return <Activity className="w-5 h-5 text-emerald-400" />;
      default:
        return <Activity className="w-5 h-5 text-zinc-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Dispatched":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "En Route":
        return "bg-orange-500/10 text-orange-400 border-orange-500/20";
      case "On Scene":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20";
      case "Completed":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      default:
        return "bg-zinc-800 text-zinc-400 border-zinc-700";
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <ResponderSidebar />

      <main className="flex-1 ml-64 p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              My Assignments
            </h1>
            <p className="text-zinc-500 text-sm">
              View active tasks and assignment history.
            </p>
          </div>

          {/* Quick Filter Tabs */}
          <div className="bg-zinc-900 border border-zinc-800 p-1 rounded-xl flex">
            {["Active", "Completed", "All"].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  filter === tab
                    ? "bg-zinc-800 text-white shadow-sm"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search by location or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-600"
            />
          </div>
        </div>

        {/* Incidents List */}
        <div className="space-y-4">
          {filteredIncidents.length > 0 ? (
            filteredIncidents.map((inc) => (
              <Link
                to={`/responder/incident/${inc.id}`}
                key={inc.id}
                className="block bg-zinc-900/50 border border-zinc-800 hover:border-zinc-600 hover:bg-zinc-900 transition-all rounded-2xl p-5 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl bg-zinc-950 border border-zinc-800`}
                    >
                      {getTypeIcon(inc.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-white text-lg">
                          {inc.location}
                        </span>
                        {inc.priority === "Critical" && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500 text-white animate-pulse">
                            CRITICAL
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-zinc-500">
                        <span className="font-mono text-zinc-400">
                          {inc.id}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {inc.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {inc.time}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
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
              </Link>
            ))
          ) : (
            <div className="text-center py-12 text-zinc-500">
              <CheckCircle2 className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>No incidents found.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
