import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Filter,
  Plus,
  Flame,
  Shield,
  Activity,
  LifeBuoy,
  MapPin,
  ChevronRight,
  Trash2,
  X,
  Siren,
  Map as MapIcon,
  Crosshair,
  Check,
  Globe,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";

// ==========================================
// SUB-COMPONENT 1: MAP PICKER (FIXED - INLINE SVG)
// ==========================================
const MapPicker = ({ isOpen, onClose, onConfirm }) => {
  const [pin, setPin] = useState(null);
  const [previewText, setPreviewText] = useState("");

  if (!isOpen) return null;

  const handleMapClick = (e) => {
    // Get click coordinates relative to the SVG container
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate percentage for responsive pin placement
    const xPct = (x / rect.width) * 100;
    const yPct = (y / rect.height) * 100;

    setPin({ x: `${xPct}%`, y: `${yPct}%` });

    // Simulate Location Detection based on grid
    let area = "Unknown Sector";
    if (yPct < 25) area = "Northern Province";
    else if (yPct > 75 && xPct < 50) area = "Southern Province";
    else if (xPct < 30 && yPct > 40) area = "Western Province (Colombo)";
    else if (xPct > 70 && yPct > 40) area = "Eastern Province";
    else if (yPct > 40 && yPct < 60 && xPct > 30 && xPct < 60)
      area = "Central Province (Kandy)";
    else area = "North Central Province";

    setPreviewText(`${area}, Sector ${Math.floor(xPct)}-${Math.floor(yPct)}`);
  };

  const confirmLocation = () => {
    if (pin) {
      onConfirm(previewText);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-4xl bg-zinc-900 border border-zinc-700 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[80vh]">
        {/* Header */}
        <div className="p-4 bg-zinc-950 border-b border-zinc-800 flex justify-between items-center">
          <div>
            <h3 className="text-white font-bold flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-500" />
              Tactical Map: Sri Lanka
            </h3>
            <p className="text-zinc-500 text-xs">
              Click target area to set dispatch coordinates
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Map Area - THE FIX */}
        <div
          className="flex-1 relative cursor-crosshair overflow-hidden bg-slate-900 group"
          onClick={handleMapClick}
        >
          {/* 1. Tactical Grid Background */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#475569 1px, transparent 1px), linear-gradient(90deg, #475569 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* 2. INLINE SVG MAP (Guaranteed to Work) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-80 p-8">
            <svg
              viewBox="0 0 405 635"
              className="h-full w-auto drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]"
              style={{
                filter: "drop-shadow(0 0 10px rgba(59, 130, 246, 0.3))",
              }}
            >
              <path
                d="M202.4,0.6C202.4,0.6,189,17.5,185.6,26.2c-3.4,8.7-22.5,18.8-22.5,18.8s-7.4,13.4-1.3,20.8s15.5,23.5,15.5,23.5s-8.1,16.8-12.8,24.2s-2.7,21.5-2.7,21.5s-14.8,20.2-18.8,30.3c-4,10.1-23.5,41-23.5,41s-8.1,28.9-8.1,36.3s4,25.5,4,25.5s-12.1,30.3-13.4,43.7c-1.3,13.4,5.4,45,8.1,51.8c2.7,6.7,18.8,55.8,21.5,63.2c2.7,7.4,6.7,28.2,12.1,35s26.9,28.9,32.3,33.6c5.4,4.7,22.2,14.8,30.3,17.5c8.1,2.7,35,0,43.7-2.7c8.7-2.7,28.2-12.1,35-18.8c6.7-6.7,13.4-18.8,16.1-28.2s2.7-32.3,0-40.3c-2.7-8.1-13.4-32.3-13.4-32.3s2.7-22.9,2.7-30.9c0-8.1-5.4-30.9-8.1-39s-12.1-26.9-12.1-26.9s2.7-18.8,5.4-26.9s10.8-22.9,13.4-32.3c2.7-9.4,5.4-26.9,2.7-37.7s-10.8-30.9-13.4-39s-2.7-25.5-5.4-33.6c-2.7-8.1-10.8-21.5-16.1-28.2s-22.9-25.5-22.9-25.5s-9.4-13.4-12.1-20.2s-2.7-18.8-2.7-18.8s-6.7-10.8-12.1-13.4C221.2,14.8,202.4,0.6,202.4,0.6z"
                fill="#1e293b"
                stroke="#3b82f6"
                strokeWidth="3"
              />
              {/* Colombo Marker */}
              <circle
                cx="95"
                cy="450"
                r="4"
                fill="#ef4444"
                className="animate-ping"
              />
              <circle cx="95" cy="450" r="3" fill="#ffffff" />
            </svg>
          </div>

          {/* 3. Instruction Overlay */}
          {!pin && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur px-4 py-2 rounded-full border border-white/10 text-white text-sm pointer-events-none z-10">
              Click map to set location
            </div>
          )}

          {/* 4. The Pin */}
          {pin && (
            <div
              className="absolute transform -translate-x-1/2 -translate-y-full transition-all duration-200 ease-out z-20"
              style={{ left: pin.x, top: pin.y }}
            >
              <MapPin className="w-10 h-10 text-red-600 fill-red-600/30 drop-shadow-xl" />
              <div className="w-2 h-2 bg-red-600 rounded-full absolute -bottom-1 left-1/2 -translate-x-1/2 animate-ping" />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-zinc-950 border-t border-zinc-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
              <Crosshair
                className={`w-5 h-5 ${
                  pin ? "text-green-500" : "text-zinc-600"
                }`}
              />
            </div>
            <div>
              <span className="block text-xs text-zinc-500 uppercase font-bold">
                Coordinates
              </span>
              <span className="block text-sm text-white font-mono">
                {pin ? previewText : "-- : --"}
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-zinc-400 hover:text-white text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={confirmLocation}
              disabled={!pin}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold rounded-lg flex items-center gap-2"
            >
              <Check className="w-4 h-4" /> Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SUB-COMPONENT 2: CREATE INCIDENT MODAL
// ==========================================
const CreateIncidentModal = ({ isOpen, onClose, onCreate }) => {
  const [form, setForm] = useState({
    type: "Medical",
    severity: "Medium",
    location: "",
  });
  const [showMap, setShowMap] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!form.location) return alert("Please select a location.");
    onCreate(form);
    setForm({ type: "Medical", severity: "Medium", location: "" });
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in zoom-in duration-200">
        <div className="w-full max-w-md bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-zinc-950">
            <h3 className="font-bold text-white text-lg">
              New Incident Report
            </h3>
            <button
              onClick={onClose}
              className="text-zinc-500 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-5 bg-zinc-900">
            {/* Type */}
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">
                Emergency Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {["Medical", "Fire", "Police", "Coast Guard"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setForm({ ...form, type })}
                    className={`py-3 rounded-xl text-sm font-bold border transition-all ${
                      form.type === type
                        ? "bg-blue-600/10 border-blue-500 text-blue-400"
                        : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Severity */}
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">
                Severity Level
              </label>
              <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800">
                {["Low", "Medium", "High", "Critical"].map((level) => (
                  <button
                    key={level}
                    onClick={() => setForm({ ...form, severity: level })}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                      form.severity === level
                        ? "bg-zinc-800 text-white shadow-sm"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">
                Location
              </label>
              <div className="flex gap-2">
                <div className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-zinc-500" />
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) =>
                      setForm({ ...form, location: e.target.value })
                    }
                    placeholder="Enter address or use map..."
                    className="bg-transparent w-full text-white text-sm outline-none placeholder:text-zinc-600"
                  />
                </div>
                <button
                  onClick={() => setShowMap(true)}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-4 rounded-xl flex items-center justify-center transition-colors shadow-lg shadow-blue-900/20"
                  title="Open Map"
                >
                  <MapIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full py-4 bg-white hover:bg-zinc-200 text-black rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
            >
              <Siren className="w-4 h-4" /> Create Ticket
            </button>
          </div>
        </div>
      </div>

      <MapPicker
        isOpen={showMap}
        onClose={() => setShowMap(false)}
        onConfirm={(addr) => setForm({ ...form, location: addr })}
      />
    </>
  );
};

// ==========================================
// MAIN COMPONENT: INCIDENT REGISTRY
// ==========================================
const INITIAL_DATA = [
  {
    id: "INC-302",
    type: "Fire",
    severity: "Critical",
    location: "Grand Hotel, Nuwara Eliya",
    status: "On Scene",
    time: "10:23 AM",
  },
  {
    id: "INC-301",
    type: "Medical",
    severity: "High",
    location: "Galle Face Green, Colombo",
    status: "En Route",
    time: "10:15 AM",
  },
  {
    id: "INC-300",
    type: "Police",
    severity: "Medium",
    location: "Temple of Tooth, Kandy",
    status: "Dispatched",
    time: "09:55 AM",
  },
];

export default function IncidentRegistry() {
  const [incidents, setIncidents] = useState(INITIAL_DATA);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const filteredData = incidents.filter((inc) => {
    const matchesFilter = filter === "All" || inc.status === filter;
    const matchesSearch =
      inc.location.toLowerCase().includes(search.toLowerCase()) ||
      inc.id.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleCreate = (formData) => {
    const newIncident = {
      id: `INC-${Math.floor(Math.random() * 900) + 100}`,
      status: "Received",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      ...formData,
    };
    setIncidents([newIncident, ...incidents]);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this incident permanently?")) {
      setIncidents((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const getTypeIcon = (type) => {
    if (type === "Fire") return <Flame className="w-4 h-4 text-red-400" />;
    if (type === "Police") return <Shield className="w-4 h-4 text-blue-400" />;
    if (type === "Medical")
      return <Activity className="w-4 h-4 text-emerald-400" />;
    return <LifeBuoy className="w-4 h-4 text-orange-400" />;
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex relative">
      <DispatcherSidebar />

      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Incident Registry
            </h1>
            <p className="text-zinc-500">
              Live feed of incoming emergency alerts.
            </p>
          </div>
          <button
            onClick={() => setIsCreateOpen(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-900/20 flex items-center gap-2 transition-all"
          >
            <Plus className="w-5 h-5" /> New Incident
          </button>
        </div>

        {/* Filters */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search location or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {["All", "Received", "Dispatched", "On Scene", "Resolved"].map(
              (status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                    filter === status
                      ? "bg-white text-black"
                      : "bg-zinc-950 text-zinc-500 border border-zinc-800 hover:text-white"
                  }`}
                >
                  {status}
                </button>
              )
            )}
          </div>
        </div>

        {/* List */}
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-zinc-800 bg-zinc-900/50 text-xs font-bold text-zinc-500 uppercase tracking-wider">
            <div className="col-span-2">Incident ID</div>
            <div className="col-span-3">Type & Severity</div>
            <div className="col-span-3">Location</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          <div className="divide-y divide-zinc-800/50">
            {filteredData.length > 0 ? (
              filteredData.map((inc) => (
                <div
                  key={inc.id}
                  className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-zinc-800/30 transition-colors group"
                >
                  <div className="col-span-2 font-mono font-bold text-white group-hover:text-blue-400 transition-colors">
                    {inc.id}
                  </div>

                  <div className="col-span-3 flex items-center gap-3">
                    <div className="p-2 bg-zinc-950 border border-zinc-800 rounded-lg">
                      {getTypeIcon(inc.type)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {inc.type}
                      </p>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded border ${
                          inc.severity === "Critical"
                            ? "text-red-400 border-red-500/30 bg-red-500/10"
                            : inc.severity === "High"
                            ? "text-orange-400 border-orange-500/30 bg-orange-500/10"
                            : "text-blue-400 border-blue-500/30 bg-blue-500/10"
                        }`}
                      >
                        {inc.severity} Priority
                      </span>
                    </div>
                  </div>

                  <div className="col-span-3 text-sm text-zinc-400 flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{inc.location}</span>
                  </div>

                  <div className="col-span-2">
                    <span
                      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium border ${
                        inc.status === "Resolved"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          : inc.status === "On Scene"
                          ? "bg-purple-500/10 text-purple-400 border-purple-500/20"
                          : "bg-zinc-800 text-zinc-300 border-zinc-700"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          inc.status === "Resolved"
                            ? "bg-emerald-500"
                            : "bg-zinc-400 animate-pulse"
                        }`}
                      />
                      {inc.status}
                    </span>
                  </div>

                  <div className="col-span-2 flex justify-end gap-2">
                    <button
                      onClick={() => handleDelete(inc.id)}
                      className="p-2 hover:bg-red-500/10 text-zinc-500 hover:text-red-500 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <Link
                      to={`/dispatcher/incident/${inc.id}`}
                      className="p-2 hover:bg-zinc-800 text-zinc-500 hover:text-white rounded-lg transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-zinc-500">
                <Siren className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>No incidents found.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <CreateIncidentModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreate}
      />
    </div>
  );
}
