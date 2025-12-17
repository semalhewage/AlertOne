import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  ChevronRight,
  Search,
  Filter,
  Siren,
  CheckCircle2,
  ArrowUpRight,
  Activity, // <--- FIXED: Added missing import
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
    location: "88 Broadway",
    status: "Completed",
    time: "Yesterday",
    date: "Oct 24",
  },
];

// --- Animations ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export default function ResponderIncidentsListPage() {
  const { id } = useParams();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredIncidents = MY_INCIDENTS.filter((inc) => {
    const matchesFilter =
      filter === "All" ||
      (filter === "Active"
        ? ["Dispatched", "On Scene", "En Route"].includes(inc.status)
        : inc.status === "Completed");
    const matchesSearch =
      inc.location.toLowerCase().includes(search.toLowerCase()) ||
      inc.id.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Dispatched":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "On Scene":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20";
      case "Completed":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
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
            <h1 className="text-2xl font-bold text-white mb-1">My Incidents</h1>
            <p className="text-zinc-500 text-sm">
              History of your assignments and reports.
            </p>
          </div>

          {/* Filter Tabs */}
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

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search by location or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Incidents List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          {filteredIncidents.length > 0 ? (
            filteredIncidents.map((inc) => (
              <Link key={inc.id} to={`/app/${id}/responder/incident/${inc.id}`}>
                <motion.div
                  variants={itemVariants}
                  className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 hover:border-zinc-700 hover:bg-zinc-900 transition-all group relative overflow-hidden"
                >
                  <div className="flex justify-between items-center relative z-10">
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-xl ${
                          inc.priority === "Critical"
                            ? "bg-red-500/10 text-red-500"
                            : "bg-blue-500/10 text-blue-500"
                        }`}
                      >
                        {inc.type === "Medical" ? (
                          <Activity className="w-5 h-5" />
                        ) : inc.type === "Fire" ? (
                          <Siren className="w-5 h-5" />
                        ) : (
                          <ArrowUpRight className="w-5 h-5" />
                        )}
                      </div>

                      <div>
                        <h3 className="font-bold text-white text-base mb-1">
                          {inc.location}
                        </h3>
                        <div className="flex items-center gap-3 text-sm text-zinc-500">
                          <span className="font-mono text-zinc-400">
                            {inc.id}
                          </span>
                          <span>•</span>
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
                </motion.div>
              </Link>
            ))
          ) : (
            <div className="text-center py-12 text-zinc-500">
              <CheckCircle2 className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>No incidents found.</p>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
