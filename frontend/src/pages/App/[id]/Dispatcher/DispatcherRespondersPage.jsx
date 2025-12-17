import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Search,
  User,
  Phone,
  MapPin,
  Shield,
  Flame,
  Activity,
  MessageSquare,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";

// --- Mock Data ---
const RESPONDERS = [
  {
    id: "P-104",
    name: "Sgt. John Miller",
    rank: "Sergeant",
    service: "Police",
    status: "Active",
    location: "Downtown Sector",
    phone: "555-0101",
  },
  {
    id: "P-105",
    name: "Off. Sarah Chen",
    rank: "Officer",
    service: "Police",
    status: "Available",
    location: "North Precinct",
    phone: "555-0102",
  },
  {
    id: "F-402",
    name: "Capt. Mike Ross",
    rank: "Captain",
    service: "Fire",
    status: "Busy",
    location: "INC-302 Scene",
    phone: "555-0201",
  },
  {
    id: "F-403",
    name: "Lt. Dan Taylor",
    rank: "Lieutenant",
    service: "Fire",
    status: "Available",
    location: "Station 4",
    phone: "555-0202",
  },
  {
    id: "M-201",
    name: "Para. Emily White",
    rank: "Paramedic",
    service: "Medical",
    status: "Active",
    location: "Hospital Route",
    phone: "555-0301",
  },
  {
    id: "M-202",
    name: "Dr. Alan Grant",
    rank: "Trauma Spec",
    service: "Medical",
    status: "Off Duty",
    location: "--",
    phone: "555-0302",
  },
];

export default function DispatcherRespondersPage() {
  const navigate = useNavigate();
  const { id } = useParams(); // Get the Center ID from URL
  const [filterService, setFilterService] = useState("All");
  const [search, setSearch] = useState("");

  // Filtering Logic
  const filteredResponders = RESPONDERS.filter((r) => {
    const matchesService =
      filterService === "All" || r.service === filterService;
    const matchesSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.id.toLowerCase().includes(search.toLowerCase());
    return matchesService && matchesSearch;
  });

  const getServiceColor = (service) => {
    switch (service) {
      case "Fire":
        return "text-red-400 bg-red-500/10 border-red-500/20";
      case "Police":
        return "text-blue-400 bg-blue-500/10 border-blue-500/20";
      case "Medical":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      default:
        return "text-zinc-400 bg-zinc-500/10 border-zinc-500/20";
    }
  };

  const getStatusIndicator = (status) => {
    switch (status) {
      case "Available":
        return (
          <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Available
          </span>
        );
      case "Active":
        return (
          <span className="flex items-center gap-1.5 text-xs font-bold text-blue-500">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />{" "}
            On Call
          </span>
        );
      case "Busy":
        return (
          <span className="flex items-center gap-1.5 text-xs font-bold text-orange-500">
            <span className="w-2 h-2 rounded-full bg-orange-500" /> Busy
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1.5 text-xs font-bold text-zinc-500">
            <span className="w-2 h-2 rounded-full bg-zinc-500 border border-zinc-700" />{" "}
            Off Duty
          </span>
        );
    }
  };

  const handleMessageClick = (responderId) => {
    // Navigate to the messages page and pass the responder ID in the URL
    navigate(`/App/${id}/Dispatcher/Messages?chat=${responderId}`);
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <DispatcherSidebar />

      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              Unit Personnel
            </h1>
            <p className="text-zinc-500 text-sm">
              Manage responder status, contact info, and current assignments.
            </p>
          </div>
          <div className="flex gap-3">
            {/* Stats Counters */}
            <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-xl flex items-center gap-3">
              <div className="text-center">
                <p className="text-[10px] text-zinc-500 uppercase font-bold">
                  Total
                </p>
                <p className="text-lg font-bold text-white leading-none">
                  {RESPONDERS.length}
                </p>
              </div>
              <div className="w-px h-6 bg-zinc-800" />
              <div className="text-center">
                <p className="text-[10px] text-zinc-500 uppercase font-bold">
                  Active
                </p>
                <p className="text-lg font-bold text-emerald-400 leading-none">
                  {
                    RESPONDERS.filter(
                      (r) => r.status === "Active" || r.status === "Busy"
                    ).length
                  }
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl mb-6 flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search Name, ID, or Rank..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-600"
            />
          </div>
          <div className="flex items-center gap-2">
            {["All", "Police", "Fire", "Medical"].map((svc) => (
              <button
                key={svc}
                onClick={() => setFilterService(svc)}
                className={`px-4 py-2 rounded-lg text-xs font-bold border transition-all ${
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

        {/* Responders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResponders.map((responder) => (
            <div
              key={responder.id}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 hover:border-zinc-700 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
                      <User className="w-6 h-6 text-zinc-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm">
                        {responder.name}
                      </h3>
                      <p className="text-xs text-zinc-500">
                        {responder.rank} • {responder.id}
                      </p>
                    </div>
                  </div>
                  <div
                    className={`p-2 rounded-lg border ${getServiceColor(
                      responder.service
                    )}`}
                  >
                    {responder.service === "Fire" ? (
                      <Flame className="w-4 h-4" />
                    ) : responder.service === "Police" ? (
                      <Shield className="w-4 h-4" />
                    ) : (
                      <Activity className="w-4 h-4" />
                    )}
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-500">Status</span>
                    {getStatusIndicator(responder.status)}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-500">Current Location</span>
                    <span className="text-zinc-300 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-zinc-600" />{" "}
                      {responder.location}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-500">Contact</span>
                    <span className="text-zinc-300 flex items-center gap-1 font-mono">
                      <Phone className="w-3 h-3 text-zinc-600" />{" "}
                      {responder.phone}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button - Navigates to Messages Page */}
              <button
                onClick={() => handleMessageClick(responder.id)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-400 hover:text-white hover:bg-zinc-900 hover:border-zinc-600 transition-all shadow-sm"
              >
                <MessageSquare className="w-4 h-4" /> Message Responder
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
