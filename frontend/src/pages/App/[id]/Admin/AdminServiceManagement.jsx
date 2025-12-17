import React, { useState } from "react";
import {
  Settings,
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
} from "lucide-react";
import AdminSidebar from "../../../../components/Admin/AdminSidebar";

// Import Modals
import AddServiceModal from "../../../../components/Admin/Modals/AddServiceModal";
import EditServiceModal from "../../../../components/Admin/Modals/EditServiceModal";

// Mock Data
const INITIAL_SERVICES = [
  {
    id: "SVC-01",
    name: "Police",
    desc: "Law enforcement and traffic control",
    active: true,
    color: "Blue",
    icon: "Shield",
    resources: 24,
  },
  {
    id: "SVC-02",
    name: "Fire",
    desc: "Fire suppression and rescue",
    active: true,
    color: "Red",
    icon: "Flame",
    resources: 12,
  },
  {
    id: "SVC-03",
    name: "Medical",
    desc: "Emergency medical services",
    active: true,
    color: "Emerald",
    icon: "Activity",
    resources: 18,
  },
  {
    id: "SVC-04",
    name: "Coast Guard",
    desc: "Maritime safety",
    active: false,
    color: "Orange",
    icon: "LifeBuoy",
    resources: 0,
  },
];

export default function AdminServiceManagement() {
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);

  // --- HANDLERS ---
  const handleAddService = (data) => {
    const newService = {
      ...data,
      id: `SVC-${Math.floor(Math.random() * 100)}`,
      active: true,
      desc: "New active service department",
      resources: 0,
    };
    setServices([...services, newService]);
  };

  const handleUpdateService = (data) => {
    setServices(
      services.map((s) => (s.id === editingService.id ? { ...s, ...data } : s))
    );
    setEditingService(null);
  };

  const toggleActive = (id) => {
    setServices(
      services.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  // Helper to render dynamic icons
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
        {/* Header */}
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

        {/* Services List */}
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
                {/* Left: Icon & Info */}
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-xl bg-zinc-950 border border-zinc-800 shadow-inner`}
                  >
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
                    <p className="text-zinc-500 text-sm">{svc.desc}</p>

                    {/* Metrics / Badges */}
                    <div className="flex items-center gap-4 mt-3">
                      <span className="text-xs text-zinc-400 bg-zinc-950 px-2 py-1 rounded border border-zinc-800 flex items-center gap-1">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: svc.color.toLowerCase() }}
                        />
                        Theme: {svc.color}
                      </span>
                      <span className="text-xs text-zinc-400 bg-zinc-950 px-2 py-1 rounded border border-zinc-800">
                        Resources: {svc.resources}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setEditingService(svc)}
                    className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-white transition-colors"
                  >
                    <Pen className="w-5 h-5" />
                  </button>

                  <button
                    onClick={() => toggleActive(svc.id)}
                    className={`text-2xl transition-colors ${
                      svc.active
                        ? "text-emerald-500 hover:text-emerald-400"
                        : "text-zinc-700 hover:text-zinc-600"
                    }`}
                  >
                    {svc.active ? (
                      <ToggleRight className="w-10 h-10" />
                    ) : (
                      <ToggleLeft className="w-10 h-10" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* --- MODALS --- */}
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
