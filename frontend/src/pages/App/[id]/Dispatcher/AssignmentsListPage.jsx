import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Filter,
  Truck,
  User,
  MapPin,
  Siren,
  ArrowRight,
  XCircle,
  Radio,
  Shield,
  Flame,
  Activity,
  MoreHorizontal,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";

// --- Mock Data: Currently Deployed Resources ---
const ACTIVE_ASSIGNMENTS = [
  {
    id: "F-10",
    type: "Vehicle",
    subType: "Engine",
    service: "Fire",
    incidentId: "INC-302",
    location: "Grand Hotel",
    status: "On Scene",
    time: "10:26 AM",
  },
  {
    id: "F-12",
    type: "Vehicle",
    subType: "Ladder",
    service: "Fire",
    incidentId: "INC-302",
    location: "Grand Hotel",
    status: "On Scene",
    time: "10:26 AM",
  },
  {
    id: "P-44",
    type: "Vehicle",
    subType: "Patrol",
    service: "Police",
    incidentId: "INC-302",
    location: "Grand Hotel",
    status: "En Route",
    time: "10:30 AM",
  },
  {
    id: "A-42",
    type: "Vehicle",
    subType: "Ambulance",
    service: "Medical",
    incidentId: "INC-301",
    location: "Highway 401",
    status: "Transporting",
    time: "10:15 AM",
  },
  {
    id: "P-10",
    type: "Vehicle",
    subType: "Patrol",
    service: "Police",
    incidentId: "INC-300",
    location: "Central Park",
    status: "On Scene",
    time: "09:55 AM",
  },
  {
    id: "Officer Dan",
    type: "Responder",
    subType: "Sergeant",
    service: "Police",
    incidentId: "INC-300",
    location: "Central Park",
    status: "On Scene",
    time: "09:55 AM",
  },
];

export default function AssignmentsListPage() {
  const [filterService, setFilterService] = useState("All");
  const [search, setSearch] = useState("");

  // Filter Logic
  const filteredAssignments = ACTIVE_ASSIGNMENTS.filter((item) => {
    const matchesService =
      filterService === "All" || item.service === filterService;
    const matchesSearch =
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.incidentId.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());
    return matchesService && matchesSearch;
  });

  const getServiceIcon = (service) => {
    switch (service) {
      case "Fire":
        return <Flame className="w-4 h-4 text-red-400" />;
      case "Police":
        return <Shield className="w-4 h-4 text-blue-400" />;
      case "Medical":
        return <Activity className="w-4 h-4 text-emerald-400" />;
      default:
        return <Siren className="w-4 h-4 text-zinc-400" />;
    }
  };

  const getStatusColor = (status) => {
    if (status === "On Scene")
      return "bg-purple-500/10 text-purple-400 border-purple-500/20";
    if (status === "Transporting")
      return "bg-orange-500/10 text-orange-400 border-orange-500/20";
    return "bg-blue-500/10 text-blue-400 border-blue-500/20";
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <DispatcherSidebar />

      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-3">
              Active Deployments
              <span className="bg-blue-600 text-white text-xs px-2.5 py-0.5 rounded-full">
                {filteredAssignments.length}
              </span>
            </h1>
            <p className="text-zinc-500 text-sm">
              Global view of all assigned resources and their current tasks.
            </p>
          </div>

          <div className="flex gap-3">
            <div className="text-right mr-4 hidden md:block">
              <p className="text-[10px] uppercase font-bold text-zinc-500">
                System Load
              </p>
              <p className="text-xs text-emerald-400 font-bold">
                Optimal (42% Utilized)
              </p>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl mb-6 flex flex-col md:flex-row gap-4 justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search Unit ID, Incident, or Location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-600"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2">
            {["All", "Police", "Fire", "Medical"].map((svc) => (
              <button
                key={svc}
                onClick={() => setFilterService(svc)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border ${
                  filterService === svc
                    ? "bg-white text-zinc-950 border-white"
                    : "bg-zinc-950 text-zinc-500 border-zinc-800 hover:text-white"
                }`}
              >
                {svc}
              </button>
            ))}
          </div>
        </div>

        {/* Assignments Table */}
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-zinc-800 bg-zinc-900/50 text-xs font-bold text-zinc-500 uppercase tracking-wider">
            <div className="col-span-3">Resource</div>
            <div className="col-span-3">Assigned To</div>
            <div className="col-span-2">Location</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          <div className="divide-y divide-zinc-800/50">
            {filteredAssignments.length > 0 ? (
              filteredAssignments.map((assign) => (
                <div
                  key={assign.id}
                  className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-zinc-800/30 transition-colors group"
                >
                  {/* Resource Info */}
                  <div className="col-span-3 flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg bg-zinc-950 border border-zinc-800`}
                    >
                      {assign.type === "Vehicle" ? (
                        <Truck className="w-4 h-4 text-zinc-400" />
                      ) : (
                        <User className="w-4 h-4 text-zinc-400" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm">
                          {assign.id}
                        </span>
                        {getServiceIcon(assign.service)}
                      </div>
                      <span className="text-xs text-zinc-500">
                        {assign.subType}
                      </span>
                    </div>
                  </div>

                  {/* Incident Link */}
                  <div className="col-span-3">
                    <Link
                      to={`/dispatcher/incident/${assign.incidentId}`}
                      className="group/link flex items-center gap-2"
                    >
                      <span className="font-mono text-blue-400 text-sm group-hover/link:underline">
                        {assign.incidentId}
                      </span>
                      <ArrowRight className="w-3 h-3 text-zinc-600 group-hover/link:text-blue-400" />
                    </Link>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Assigned at {assign.time}
                    </p>
                  </div>

                  {/* Location */}
                  <div className="col-span-2 text-sm text-zinc-300 truncate flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-zinc-500 shrink-0" />
                    {assign.location}
                  </div>

                  {/* Status */}
                  <div className="col-span-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${getStatusColor(
                        assign.status
                      )}`}
                    >
                      {assign.status}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="col-span-2 flex justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    <Link
                      to={`/dispatcher/assignments/${assign.incidentId}`}
                      className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors"
                      title="Manage Assignments"
                    >
                      <Radio className="w-4 h-4" />
                    </Link>
                    <button
                      className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-400 hover:text-red-400 transition-colors"
                      title="Unassign Unit"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-zinc-500">
                <Truck className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>No active assignments found.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
