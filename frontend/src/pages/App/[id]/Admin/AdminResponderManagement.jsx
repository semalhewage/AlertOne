import React, { useState } from "react";
import {
  Siren,
  Shield,
  Flame,
  Activity,
  Plus,
  MoreHorizontal,
  Search,
  Filter,
  Pen,
} from "lucide-react";
import AdminSidebar from "../../../../components/Admin/AdminSidebar";

// Import Modals
import RegisterResponderModal from "../../../../components/Admin/Modals/RegisterResponderModal";
import EditResponderModal from "../../../../components/Admin/Modals/EditResponderModal";

// Mock Data
const INITIAL_RESPONDERS = [
  {
    id: "R-001",
    name: "John Miller",
    service: "Police",
    rank: "Sergeant",
    status: "On Duty",
    assigned: "P-104",
    badge: "4922",
  },
  {
    id: "R-002",
    name: "Mike Ross",
    service: "Fire",
    rank: "Captain",
    status: "Busy",
    assigned: "INC-302",
    badge: "2021",
  },
  {
    id: "R-003",
    name: "Emily White",
    service: "Medical",
    rank: "Paramedic",
    status: "Off Duty",
    assigned: "-",
    badge: "MED-55",
  },
];

export default function AdminResponderManagement() {
  const [responders, setResponders] = useState(INITIAL_RESPONDERS);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Modal States
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [editingResponder, setEditingResponder] = useState(null);

  // --- HANDLERS ---
  const handleRegister = (data) => {
    const newResponder = {
      ...data,
      id: `R-${Math.floor(Math.random() * 1000)}`,
      status: "Off Duty",
      assigned: "-",
    };
    setResponders([newResponder, ...responders]);
  };

  const handleSaveEdit = (updatedData) => {
    setResponders(
      responders.map((r) =>
        r.id === editingResponder.id ? { ...r, ...updatedData } : r
      )
    );
    setEditingResponder(null);
  };

  // Filter Logic
  const filteredResponders = responders.filter((r) => {
    const matchesService = filter === "All" || r.service === filter;
    const matchesSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.badge.toLowerCase().includes(search.toLowerCase());
    return matchesService && matchesSearch;
  });

  const getStatusColor = (status) => {
    if (status === "On Duty")
      return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    if (status === "Busy")
      return "bg-orange-500/10 text-orange-500 border-orange-500/20";
    return "bg-zinc-800 text-zinc-500 border-zinc-700";
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Responder Units</h1>
            <p className="text-zinc-500 text-sm">
              Assign ranks, services, and duty profiles.
            </p>
          </div>
          <button
            onClick={() => setIsRegisterOpen(true)}
            className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-violet-900/20 transition-all"
          >
            <Plus className="w-4 h-4" /> Register Responder
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="bg-zinc-900/50 border border-zinc-800 p-1 rounded-xl flex gap-1 w-fit">
            {["All", "Police", "Fire", "Medical"].map((f) => (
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

          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search Name or Badge..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
            />
          </div>
        </div>

        {/* Responders Table */}
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-900/50 text-zinc-500 font-bold uppercase text-xs border-b border-zinc-800">
              <tr>
                <th className="p-4">Responder</th>
                <th className="p-4">Service</th>
                <th className="p-4">Rank & Badge</th>
                <th className="p-4">Current Status</th>
                <th className="p-4">Assignment</th>
                <th className="p-4 text-right">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {filteredResponders.map((res) => (
                <tr
                  key={res.id}
                  className="hover:bg-zinc-800/30 group transition-colors"
                >
                  <td className="p-4 font-bold text-white flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-bold text-zinc-400">
                      {res.name.charAt(0)}
                    </div>
                    {res.name}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-zinc-300">
                      {res.service === "Police" ? (
                        <Shield className="w-4 h-4 text-blue-400" />
                      ) : res.service === "Fire" ? (
                        <Flame className="w-4 h-4 text-red-400" />
                      ) : (
                        <Activity className="w-4 h-4 text-emerald-400" />
                      )}
                      {res.service}
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-white text-xs font-bold">{res.rank}</p>
                    <p className="text-zinc-500 text-[10px] font-mono">
                      #{res.badge}
                    </p>
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${getStatusColor(
                        res.status
                      )}`}
                    >
                      {res.status}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-zinc-400 text-xs">
                    {res.assigned === "-" ? (
                      <span className="text-zinc-600">Idle</span>
                    ) : (
                      <span className="text-white">{res.assigned}</span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setEditingResponder(res)}
                      className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-white transition-colors opacity-60 group-hover:opacity-100"
                    >
                      <Pen className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredResponders.length === 0 && (
            <div className="p-12 text-center text-zinc-500">
              <Siren className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>No responders found.</p>
            </div>
          )}
        </div>
      </main>

      {/* --- MODALS --- */}
      <RegisterResponderModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onRegister={handleRegister}
      />

      <EditResponderModal
        isOpen={!!editingResponder}
        onClose={() => setEditingResponder(null)}
        responder={editingResponder}
        onSave={handleSaveEdit}
      />
    </div>
  );
}
