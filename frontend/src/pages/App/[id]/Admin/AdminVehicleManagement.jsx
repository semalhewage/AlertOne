import React, { useState } from "react";
import {
  Truck,
  Pen,
  Trash2,
  Plus,
  Wrench,
  Filter,
  CheckCircle2,
  Siren,
  Search,
} from "lucide-react";
import AdminSidebar from "../../../../components/Admin/AdminSidebar";

// Imports for Modals
import AddVehicleModal from "../../../../components/Admin/Modals/AddVehicleModal";
import EditVehicleModal from "../../../../components/Admin/Modals/EditVehicleModal"; // [NEW]
import VehicleMaintenanceModal from "../../../../components/Admin/Modals/VehicleMaintenanceModal";

// Mock Data
const INITIAL_VEHICLES = [
  {
    id: "P-104",
    type: "Patrol Car",
    service: "Police",
    status: "Available",
    lastMaint: "2025-10-10",
  },
  {
    id: "F-201",
    type: "Fire Engine",
    service: "Fire",
    status: "Assigned",
    lastMaint: "2025-09-15",
  },
  {
    id: "A-55",
    type: "Ambulance",
    service: "Medical",
    status: "Maintenance",
    lastMaint: "2025-08-01",
  },
  {
    id: "P-200",
    type: "SUV Interceptor",
    service: "Police",
    status: "Available",
    lastMaint: "2025-11-02",
  },
];

export default function AdminVehicleManagement() {
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Modal States
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null); // [NEW] Stores vehicle being edited
  const [maintenanceTarget, setMaintenanceTarget] = useState(null);

  // --- HANDLERS ---
  const handleAddVehicle = (newVehicle) => {
    const vehicleWithMeta = {
      ...newVehicle,
      status: "Available",
      lastMaint: new Date().toISOString().split("T")[0],
    };
    setVehicles([vehicleWithMeta, ...vehicles]);
  };

  // [NEW] Handle saving edits
  const handleSaveEdit = (updatedData) => {
    setVehicles(
      vehicles.map((v) =>
        v.id === editingVehicle.id ? { ...v, ...updatedData } : v
      )
    );
    setEditingVehicle(null); // Close modal
  };

  const handleMaintenanceConfirm = () => {
    setVehicles(
      vehicles.map((v) =>
        v.id === maintenanceTarget.id ? { ...v, status: "Maintenance" } : v
      )
    );
    setMaintenanceTarget(null);
  };

  const handleRestore = (id) => {
    if (window.confirm("Mark vehicle as repaired and Available?")) {
      setVehicles(
        vehicles.map((v) => (v.id === id ? { ...v, status: "Available" } : v))
      );
    }
  };

  // Filter Logic
  const filteredVehicles = vehicles.filter((v) => {
    const matchesService = filter === "All" || v.service === filter;
    const matchesSearch = v.id.toLowerCase().includes(search.toLowerCase());
    return matchesService && matchesSearch;
  });

  const getStatusBadge = (status) => {
    if (status === "Available")
      return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    if (status === "Assigned")
      return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    if (status === "Maintenance")
      return "bg-red-500/10 text-red-500 border-red-500/20";
    return "bg-zinc-800 text-zinc-500";
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Vehicle Registry</h1>
            <p className="text-zinc-500 text-sm">
              Manage fleet availability, service types, and maintenance.
            </p>
          </div>
          <button
            onClick={() => setIsAddOpen(true)}
            className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-violet-900/20 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Vehicle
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
              placeholder="Search ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
            />
          </div>
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredVehicles.map((veh) => (
            <div
              key={veh.id}
              className="bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl hover:border-zinc-700 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400`}
                  >
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">{veh.id}</h3>
                    <p className="text-xs text-zinc-500">{veh.type}</p>
                  </div>
                </div>
                <div
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border ${getStatusBadge(
                    veh.status
                  )}`}
                >
                  {veh.status}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                <div className="flex flex-col">
                  <span className="text-[10px] text-zinc-600 uppercase font-bold">
                    Service
                  </span>
                  <span className="text-xs text-zinc-300">{veh.service}</span>
                </div>

                <div className="flex gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                  {veh.status === "Maintenance" ? (
                    <button
                      onClick={() => handleRestore(veh.id)}
                      className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500 hover:bg-emerald-500 hover:text-white transition-colors"
                      title="Mark Fixed"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setMaintenanceTarget(veh)}
                      className="p-2 bg-zinc-950 rounded-lg text-zinc-400 hover:text-orange-500 transition-colors"
                      title="Maintenance"
                    >
                      <Wrench className="w-4 h-4" />
                    </button>
                  )}
                  {/* Edit Button Connected Here */}
                  <button
                    onClick={() => setEditingVehicle(veh)}
                    className="p-2 bg-zinc-950 rounded-lg text-zinc-400 hover:text-white transition-colors"
                    title="Edit Vehicle"
                  >
                    <Pen className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* --- MODALS --- */}
      <AddVehicleModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAdd={handleAddVehicle}
      />

      <EditVehicleModal
        isOpen={!!editingVehicle}
        onClose={() => setEditingVehicle(null)}
        vehicle={editingVehicle}
        onSave={handleSaveEdit}
      />

      <VehicleMaintenanceModal
        isOpen={!!maintenanceTarget}
        onClose={() => setMaintenanceTarget(null)}
        vehicle={maintenanceTarget}
        onConfirm={handleMaintenanceConfirm}
      />
    </div>
  );
}
