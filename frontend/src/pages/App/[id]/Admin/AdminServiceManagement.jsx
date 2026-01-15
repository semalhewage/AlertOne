import React, { useState, useEffect } from "react";
import {
  Shield,
  Flame,
  Activity,
  LifeBuoy,
  Plus,
  ToggleLeft,
  ToggleRight,
  Pen,
  Zap,
  Droplet,
  Loader2,
  Trash2,
} from "lucide-react";
import AdminSidebar from "../../../../components/Admin/AdminSidebar";
import { api } from "../../../../utils/api";

import AddServiceModal from "../../../../components/Admin/Modals/AddServiceModal";
import EditServiceModal from "../../../../components/Admin/Modals/EditServiceModal";

export default function AdminServiceManagement() {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);

  const fetchServices = async () => {
    try {
      setIsLoading(true);
      const data = await api.services.getAll();
      setServices(data.map((s) => ({ ...s, id: s._id })));
    } catch (error) {
      console.error("Failed to fetch services:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleAddService = async (data) => {
    try {
      await api.services.create(data);
      fetchServices();
      setIsAddOpen(false);
    } catch (error) {
      alert("Failed to add service: " + error.message);
    }
  };

  const handleUpdateService = async (data) => {
    try {
      await api.services.update(editingService.id, data);
      fetchServices();
      setEditingService(null);
    } catch (error) {
      alert("Failed to update service: " + error.message);
    }
  };

  const toggleActive = async (id) => {
    const service = services.find((s) => s.id === id);
    try {
      await api.services.update(id, { ...service, active: !service.active });
      fetchServices();
    } catch (error) {
      alert("Failed to toggle service: " + error.message);
    }
  };

  const getIcon = (iconName) => {
    switch (iconName) {
      case "Shield":
        return <Shield className="w-6 h-6 text-white" />;
      case "Flame":
        return <Flame className="w-6 h-6 text-white" />;
      case "Activity":
        return <Activity className="w-6 h-6 text-white" />;
      case "LifeBuoy":
        return <LifeBuoy className="w-6 h-6 text-white" />;
      case "Zap":
        return <Zap className="w-6 h-6 text-white" />;
      default:
        return <Droplet className="w-6 h-6 text-white" />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Service Configuration
            </h1>
            <p className="text-zinc-500 text-sm">
              Enable emergency services and configure routing.
            </p>
          </div>
          <button
            onClick={() => setIsAddOpen(true)}
            className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-violet-900/20 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Service
          </button>
        </div>

        {isLoading ? (
          <div className="p-12 flex justify-center text-zinc-500">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : (
          <div className="space-y-4">
            {services.map((svc) => (
              <div
                key={svc.id}
                className={`p-6 rounded-2xl border transition-all ${
                  svc.active
                    ? "bg-zinc-900/50 border-zinc-800"
                    : "bg-zinc-950 border-zinc-900 opacity-60"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 shadow-inner">
                      {getIcon(svc.icon)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        {svc.name} Department
                        {!svc.active && (
                          <span className="text-[10px] bg-zinc-800 text-zinc-500 px-2 py-0.5 rounded uppercase">
                            Inactive
                          </span>
                        )}
                      </h3>
                      <p className="text-zinc-500 text-sm">{svc.description}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <span className="text-xs text-zinc-400 bg-zinc-950 px-2 py-1 rounded border border-zinc-800 flex items-center gap-1">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{
                              backgroundColor: svc.color?.toLowerCase(),
                            }}
                          />
                          Theme: {svc.color}
                        </span>
                        <span className="text-xs text-zinc-400 bg-zinc-950 px-2 py-1 rounded border border-zinc-800">
                          Active Units: {svc.activeUnits || 0}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingService(svc)}
                      className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-white transition-colors"
                      title="Edit Service"
                    >
                      <Pen className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => toggleActive(svc.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        svc.active
                          ? "text-emerald-500 hover:bg-emerald-500/10"
                          : "text-zinc-600 hover:text-zinc-500 hover:bg-zinc-800/50"
                      }`}
                      title={
                        svc.active ? "Deactivate Service" : "Activate Service"
                      }
                    >
                      {svc.active ? (
                        <ToggleRight className="w-8 h-8" />
                      ) : (
                        <ToggleLeft className="w-8 h-8" />
                      )}
                    </button>
                    <button
                      onClick={() => handleDeleteService(svc.id)}
                      className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-600 hover:text-red-500 transition-colors ml-2"
                      title="Delete Service"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <AddServiceModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAdd={handleAddService}
      />

      <EditServiceModal
        isOpen={!!editingService}
        onClose={() => setEditingService(null)}
        service={editingService}
        onSave={handleUpdateService}
      />
    </div>
  );
}
