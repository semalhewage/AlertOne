import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Search,
  Filter,
  MapPin,
  Shield,
  Flame,
  Activity,
  Truck,
  User,
  Plus,
  X,
  CheckCircle2,
  AlertTriangle,
  Siren,
  Radio,
  Loader2,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";

// --- Mock Data ---
const MOCK_INCIDENT = {
  id: "INC-302",
  type: "Fire",
  priority: "Critical",
  location: "Grand Hotel, 45 Queen St",
  requiredResources: { engine: 2, ladder: 1, ambulance: 1, police: 2 },
};

const MOCK_RESOURCES = [
  {
    id: "F-10",
    type: "Vehicle",
    subType: "Engine",
    service: "Fire",
    status: "Available",
    distance: "0.8 km",
  },
  {
    id: "F-12",
    type: "Vehicle",
    subType: "Ladder",
    service: "Fire",
    status: "Available",
    distance: "1.2 km",
  },
  {
    id: "A-42",
    type: "Vehicle",
    subType: "Ambulance",
    service: "Medical",
    status: "Available",
    distance: "2.5 km",
  },
  {
    id: "P-20",
    type: "Vehicle",
    subType: "Patrol",
    service: "Police",
    status: "Busy",
    distance: "0.5 km",
  },
  {
    id: "P-21",
    type: "Vehicle",
    subType: "Patrol",
    service: "Police",
    status: "Available",
    distance: "1.1 km",
  },
  {
    id: "John Doe",
    type: "Responder",
    subType: "Captain",
    service: "Fire",
    status: "Available",
    distance: "0.8 km",
  },
  {
    id: "Sarah Smith",
    type: "Responder",
    subType: "Paramedic",
    service: "Medical",
    status: "Available",
    distance: "2.5 km",
  },
];

export default function IncidentAssignmentPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Vehicles"); // Vehicles | Responders
  const [filterService, setFilterService] = useState("All"); // All | Fire | Police | Medical
  const [assigned, setAssigned] = useState([]);
  const [saving, setSaving] = useState(false);

  // Filter Logic
  const resourcesList = MOCK_RESOURCES.filter((res) => {
    const typeMatch =
      activeTab === "Vehicles"
        ? res.type === "Vehicle"
        : res.type === "Responder";
    const serviceMatch =
      filterService === "All" || res.service === filterService;
    // Exclude already assigned resources so they don't show up in the list twice
    const isNotAssigned = !assigned.find((a) => a.id === res.id);
    return typeMatch && serviceMatch && isNotAssigned;
  });

  const handleAssign = (resource) => {
    if (resource.status === "Busy") {
      const confirmAssign = window.confirm(
        "Warning: This unit is currently marked BUSY. Do you want to reassign them?"
      );
      if (!confirmAssign) return;
    }
    setAssigned([...assigned, resource]);
  };

  const handleRemove = (resourceId) => {
    setAssigned(assigned.filter((a) => a.id !== resourceId));
  };

  const handleBroadcast = () => {
    setSaving(true);
    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      alert(`Assignments for ${id || "INC-302"} broadcasted successfully!`);
    }, 1500);
  };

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

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <DispatcherSidebar />

      <main className="flex-1 ml-64 p-6 h-screen flex flex-col overflow-hidden">
        {/* Header Section */}
        <header className="flex items-center justify-between mb-6 shrink-0">
          <div className="flex items-center gap-4">
            <Link
              to={`/dispatcher/incident/${id || "INC-302"}`}
              className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                Resource Allocation
                <span className="text-sm font-mono bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-zinc-400">
                  {id || "INC-302"}
                </span>
              </h1>
              <div className="flex items-center gap-3 text-sm text-zinc-500 mt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {MOCK_INCIDENT.location}
                </span>
                <span className="w-1 h-1 rounded-full bg-zinc-800" />
                <span className="text-red-400 font-bold">
                  {MOCK_INCIDENT.priority} Priority
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right mr-4 hidden xl:block">
              <p className="text-[10px] uppercase font-bold text-zinc-500">
                Requirements
              </p>
              <p className="text-xs text-zinc-300">
                2 Engines • 1 Ladder • 1 Ambulance • 2 Patrol
              </p>
            </div>
            <button
              onClick={handleBroadcast}
              disabled={assigned.length === 0 || saving}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-900/20 flex items-center gap-2 transition-all"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Radio className="w-4 h-4" />
              )}
              Broadcast Assignments
            </button>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
          {/* LEFT PANEL: Available Resources List */}
          <div className="col-span-7 flex flex-col bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden">
            {/* Toolbar / Filters */}
            <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex flex-col sm:flex-row gap-4 justify-between items-center shrink-0">
              {/* Type Tabs */}
              <div className="flex bg-zinc-950 p-1 rounded-lg border border-zinc-800">
                {["Vehicles", "Responders"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                      activeTab === tab
                        ? "bg-zinc-800 text-white shadow-sm"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Service Filter */}
              <div className="flex items-center gap-2">
                {["All", "Fire", "Police", "Medical"].map((svc) => (
                  <button
                    key={svc}
                    onClick={() => setFilterService(svc)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      filterService === svc
                        ? "bg-blue-500/10 border-blue-500/50 text-blue-400"
                        : "bg-transparent border-transparent text-zinc-500 hover:bg-zinc-800"
                    }`}
                  >
                    {svc}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Resource List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
              {resourcesList.length > 0 ? (
                resourcesList.map((res) => (
                  <div
                    key={res.id}
                    className="group bg-zinc-900 border border-zinc-800 p-3 rounded-xl flex items-center justify-between hover:border-zinc-600 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-2.5 rounded-lg bg-zinc-950 border border-zinc-800`}
                      >
                        {res.type === "Vehicle" ? (
                          <Truck className="w-5 h-5 text-zinc-400" />
                        ) : (
                          <User className="w-5 h-5 text-zinc-400" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-sm flex items-center gap-2">
                          {res.id}
                          {getServiceIcon(res.service)}
                        </h3>
                        <p className="text-xs text-zinc-500">
                          {res.subType} • {res.distance} away
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span
                        className={`text-[10px] uppercase font-bold px-2 py-1 rounded border ${
                          res.status === "Available"
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                            : "bg-red-500/10 text-red-500 border-red-500/20"
                        }`}
                      >
                        {res.status}
                      </span>
                      <button
                        onClick={() => handleAssign(res)}
                        className="bg-white hover:bg-zinc-200 text-zinc-950 p-2 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-zinc-600">
                  <Search className="w-12 h-12 mb-2 opacity-20" />
                  <p>No available resources found.</p>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT PANEL: Staging Area */}
          <div className="col-span-5 flex flex-col bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-sm shrink-0">
              <h2 className="font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-500" />
                Staged for Assignment
                <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                  {assigned.length}
                </span>
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <AnimatePresence>
                {assigned.length > 0 ? (
                  assigned.map((res) => (
                    <motion.div
                      key={res.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="bg-zinc-950 border border-zinc-800 p-3 rounded-xl flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-1.5 h-10 rounded-full ${
                            res.service === "Fire"
                              ? "bg-red-500"
                              : res.service === "Police"
                              ? "bg-blue-500"
                              : "bg-emerald-500"
                          }`}
                        />
                        <div>
                          <p className="font-bold text-white text-sm">
                            {res.id}
                          </p>
                          <p className="text-xs text-zinc-500">{res.subType}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {res.status === "Busy" && (
                          <div className="group relative">
                            <AlertTriangle className="w-4 h-4 text-orange-500" />
                            <span className="absolute right-0 top-6 w-max bg-orange-500 text-zinc-950 text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                              Unit was Busy
                            </span>
                          </div>
                        )}
                        <button
                          onClick={() => handleRemove(res.id)}
                          className="text-zinc-500 hover:text-red-400 p-1 rounded-md hover:bg-red-500/10 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="border-2 border-dashed border-zinc-800 rounded-xl h-32 flex flex-col items-center justify-center text-zinc-600 m-4">
                    <p className="text-sm font-medium">No resources selected</p>
                    <p className="text-xs">
                      Select units from the list to assign
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Summary */}
            <div className="p-4 border-t border-zinc-800 bg-zinc-900/50 shrink-0">
              <div className="flex justify-between text-xs text-zinc-400 mb-2">
                <span>Total Units:</span>
                <span className="text-white font-mono">{assigned.length}</span>
              </div>
              <div className="flex justify-between text-xs text-zinc-400">
                <span>Estimated Arrival:</span>
                <span className="text-emerald-400 font-mono">~4 mins</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
