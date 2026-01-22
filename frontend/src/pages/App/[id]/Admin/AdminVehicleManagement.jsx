import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Truck,
  Pen,
  Plus,
  Wrench,
  CheckCircle2,
  Search,
  Loader2,
  Car,
  Flame,
  Heart,
  Anchor,
  Calendar,
} from "lucide-react";
import AdminSidebar from "../../../../components/Admin/AdminSidebar";
import { api } from "../../../../utils/api";
import socketService from "../../../../utils/socket";

import AddVehicleModal from "../../../../components/Admin/Modals/AddVehicleModal";
import EditVehicleModal from "../../../../components/Admin/Modals/EditVehicleModal";
import VehicleMaintenanceModal from "../../../../components/Admin/Modals/VehicleMaintenanceModal";

export default function AdminVehicleManagement() {
  const { id } = useParams();
  const [vehicles, setVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [maintenanceTarget, setMaintenanceTarget] = useState(null);

  const fetchVehicles = async () => {
    try {
      setIsLoading(true);
      const data = await api.vehicles.getAll();
      setVehicles(data.map((v) => ({ ...v, id: v._id })));
    } catch (error) {
      console.error("Failed to fetch vehicles:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  // WebSocket listener for real-time vehicle updates
  useEffect(() => {
    const socket = socketService.connect(id);

    socket.on("vehicle-updated", (updatedVehicle) => {
      setVehicles((prev) =>
        prev.map((v) =>
          v._id === updatedVehicle._id || v.id === updatedVehicle._id
            ? { ...updatedVehicle, id: updatedVehicle._id }
            : v,
        ),
      );
    });

    socket.on("vehicle-created", (newVehicle) => {
      setVehicles((prev) => [{ ...newVehicle, id: newVehicle._id }, ...prev]);
    });

    socket.on("vehicle-deleted", (vehicleId) => {
      setVehicles((prev) =>
        prev.filter((v) => v._id !== vehicleId && v.id !== vehicleId),
      );
    });

    return () => {
      socket.off("vehicle-updated");
      socket.off("vehicle-created");
      socket.off("vehicle-deleted");
    };
  }, [id]);

  const handleAddVehicle = async (newVehicle) => {
    try {
      await api.vehicles.create(newVehicle);
      fetchVehicles();
      setIsAddOpen(false);
    } catch (error) {
      alert("Failed to add vehicle: " + error.message);
    }
  };

  const handleSaveEdit = async (updatedData) => {
    try {
      await api.vehicles.update(editingVehicle.id, updatedData);
      fetchVehicles();
      setEditingVehicle(null);
    } catch (error) {
      alert("Failed to update vehicle: " + error.message);
    }
  };

  const handleMaintenanceConfirm = async () => {
    try {
      await api.vehicles.updateMaintenance(maintenanceTarget.id, "Maintenance");
      fetchVehicles();
      setMaintenanceTarget(null);
    } catch (error) {
      alert("Failed to update maintenance: " + error.message);
    }
  };

  const handleRestore = async (id) => {
    if (window.confirm("Mark vehicle as repaired and Available?")) {
      try {
        await api.vehicles.updateMaintenance(id, "Available");
        fetchVehicles();
      } catch (error) {
        alert("Failed to restore vehicle: " + error.message);
      }
    }
  };

  const filteredVehicles = vehicles.filter((v) => {
    const matchesService = filter === "All" || v.service === filter;
    const searchTerm = search.toLowerCase();
    const matchesSearch =
      v.vehicleId?.toLowerCase().includes(searchTerm) ||
      v.type?.toLowerCase().includes(searchTerm);
    return matchesService && matchesSearch;
  });

  const getStatusBadge = (status) => {
    if (status === "Available")
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
    if (status === "Assigned")
      return "bg-blue-500/10 text-blue-400 border-blue-500/30";
    if (status === "Maintenance")
      return "bg-amber-500/10 text-amber-400 border-amber-500/30";
    return "bg-zinc-800 text-zinc-500";
  };

  const getServiceConfig = (service) => {
    switch (service) {
      case "Police":
        return {
          icon: Car,
          color: "text-blue-400",
          bgColor: "bg-blue-500/10",
          borderColor: "border-blue-500/30",
          gradient: "from-blue-600/20 to-blue-900/10",
        };
      case "Fire":
        return {
          icon: Flame,
          color: "text-orange-400",
          bgColor: "bg-orange-500/10",
          borderColor: "border-orange-500/30",
          gradient: "from-orange-600/20 to-red-900/10",
        };
      case "Medical":
        return {
          icon: Heart,
          color: "text-rose-400",
          bgColor: "bg-rose-500/10",
          borderColor: "border-rose-500/30",
          gradient: "from-rose-600/20 to-pink-900/10",
        };
      case "Coast Guard":
        return {
          icon: Anchor,
          color: "text-cyan-400",
          bgColor: "bg-cyan-500/10",
          borderColor: "border-cyan-500/30",
          gradient: "from-cyan-600/20 to-teal-900/10",
        };
      default:
        return {
          icon: Truck,
          color: "text-zinc-400",
          bgColor: "bg-zinc-500/10",
          borderColor: "border-zinc-500/30",
          gradient: "from-zinc-600/20 to-zinc-900/10",
        };
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const stats = {
    total: vehicles.length,
    available: vehicles.filter((v) => v.status === "Available").length,
    assigned: vehicles.filter((v) => v.status === "Assigned").length,
    maintenance: vehicles.filter((v) => v.status === "Maintenance").length,
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        {}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">
              Vehicle Registry
            </h1>
            <p className="text-zinc-500 text-sm">
              Manage fleet availability, service types, and maintenance
              schedules.
            </p>
          </div>
          <button
            onClick={() => setIsAddOpen(true)}
            className="bg-gradient-to-r from-violet-600 to-violet-500 hover:from-violet-500 hover:to-violet-400 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-violet-900/30 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Vehicle
          </button>
        </div>

        {}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
            <p className="text-zinc-500 text-xs font-medium uppercase mb-1">
              Total Fleet
            </p>
            <p className="text-2xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4">
            <p className="text-emerald-500/70 text-xs font-medium uppercase mb-1">
              Available
            </p>
            <p className="text-2xl font-bold text-emerald-400">
              {stats.available}
            </p>
          </div>
          <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4">
            <p className="text-blue-500/70 text-xs font-medium uppercase mb-1">
              Assigned
            </p>
            <p className="text-2xl font-bold text-blue-400">{stats.assigned}</p>
          </div>
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4">
            <p className="text-amber-500/70 text-xs font-medium uppercase mb-1">
              Maintenance
            </p>
            <p className="text-2xl font-bold text-amber-400">
              {stats.maintenance}
            </p>
          </div>
        </div>

        {}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="bg-zinc-900/50 border border-zinc-800 p-1 rounded-xl flex gap-1 w-fit">
            {["All", "Police", "Fire", "Medical", "Coast Guard"].map((f) => (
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
              placeholder="Search by ID or type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 transition-colors"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="p-12 flex justify-center text-zinc-500">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : filteredVehicles.length === 0 ? (
          <div className="p-12 text-center text-zinc-500">
            <Truck className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="font-medium">No vehicles found</p>
            <p className="text-sm text-zinc-600">
              Try adjusting your search or filter
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredVehicles.map((veh) => {
              const serviceConfig = getServiceConfig(veh.service);
              const ServiceIcon = serviceConfig.icon;

              return (
                <div
                  key={veh.id}
                  className={`bg-gradient-to-br ${serviceConfig.gradient} border ${serviceConfig.borderColor} p-5 rounded-2xl hover:scale-[1.02] transition-all duration-200 group`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-3 rounded-xl ${serviceConfig.bgColor} ${serviceConfig.color} border ${serviceConfig.borderColor}`}
                      >
                        <ServiceIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-lg tracking-wide">
                          {veh.vehicleId || "N/A"}
                        </h3>
                        <p className="text-xs text-zinc-400">{veh.type}</p>
                      </div>
                    </div>
                    <div
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border ${getStatusBadge(
                        veh.status,
                      )}`}
                    >
                      {veh.status}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-800/50">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-xs font-semibold ${serviceConfig.color}`}
                        >
                          {veh.service}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-zinc-500">
                        <Calendar className="w-3 h-3" />
                        <span className="text-[10px]">
                          {formatDate(veh.lastMaintenance)}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                      {veh.status === "Maintenance" ? (
                        <button
                          onClick={() => handleRestore(veh.id)}
                          className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 hover:bg-emerald-500 hover:text-white transition-colors"
                          title="Mark Fixed"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => setMaintenanceTarget(veh)}
                          className="p-2 bg-zinc-900/50 rounded-lg text-zinc-400 hover:text-amber-400 hover:bg-amber-500/10 transition-colors"
                          title="Send to Maintenance"
                        >
                          <Wrench className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => setEditingVehicle(veh)}
                        className="p-2 bg-zinc-900/50 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                        title="Edit Vehicle"
                      >
                        <Pen className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {}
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
