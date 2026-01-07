import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Clock,
  User,
  Truck,
  Phone,
  CheckCircle2,
  AlertTriangle,
  Siren,
  Loader2,
  Trash2,
  Edit2,
  X,
  Plus,
  Check,
  Search,
  FileText,
  History,
  Save,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";
import { api } from "../../../../utils/api";
import socketService from "../../../../utils/socket";


const STATUS_FLOW = [
  "Received",
  "Dispatched",
  "En Route",
  "On Scene",
  "Resolved",
];

const normalizeIncident = (incidentData) => {
  return {
    ...incidentData,
    id: incidentData._id || incidentData.id, 
    status: incidentData.status || "Received",
    type: incidentData.type || "Unknown",
    priority: incidentData.priority || "Medium",
    location:
      incidentData.location?.address || incidentData.location || "Unknown",
    description: incidentData.description || "",
    reporterName:
      incidentData.reporterName || incidentData.reporter?.name || "Anonymous",
    reporterPhone:
      incidentData.reporterPhone || incidentData.reporter?.phone || "N/A",
    timeReceived: incidentData.createdAt
      ? new Date(incidentData.createdAt).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      : "N/A",
    assignedResources: [
      ...(incidentData.assignedResponders?.map((r) => ({
        id: r._id || r.id || r,
        type: r.type || r.role || "Responder",
        status: r.status || "Dispatched",
        name: r.name || "Unknown",
        department: r.department || r.dept || "Emergency",
      })) || []),
      ...(incidentData.assignedVehicles?.map((v) => ({
        id: v._id || v.id || v,
        type: "Vehicle",
        status: v.status || "Dispatched",
        name: v.vehicleId || `Vehicle ${v._id}`,
        department: v.type || "Fleet",
      })) || []),
    ],
    assignedVehicles:
      incidentData.assignedVehicles?.map((v) => ({
        id: v._id || v.id || v,
        vehicleId: v.vehicleId || "Unknown",
        type: v.type || "Vehicle",
        status: v.status || "Dispatched",
      })) || [],
    timeline: incidentData.timeline || [
      {
        action: "Incident Received",
        time: incidentData.createdAt
          ? new Date(incidentData.createdAt).toLocaleTimeString()
          : "N/A",
        user: "System",
      },
    ],
    notes: incidentData.notes || [],
  };
};

export default function IncidentManagementPage() {
  const { id, incidentId } = useParams();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [availableResponders, setAvailableResponders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [noteInput, setNoteInput] = useState("");
  const [formData, setFormData] = useState({});

  
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedFleetIds, setSelectedFleetIds] = useState([]);
  const [selectedVehicleIds, setSelectedVehicleIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [availableVehicles, setAvailableVehicles] = useState([]);
  const [assignmentTab, setAssignmentTab] = useState("responders"); 

  const fetchIncidentData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [incidentData, respondersData, vehiclesData] = await Promise.all([
        api.incidents.getById(incidentId),
        api.responders.getAll(),
        api.vehicles.getAll(),
      ]);

      const normalized = normalizeIncident(incidentData);
      setIncident(normalized);
      setFormData(normalized);

      
      const assignedIds = normalized.assignedResources.map((r) => r.id);
      const available = (respondersData || [])
        .filter(
          (r) =>
            (r.status === "Available" ||
              r.status === "On Duty" ||
              r.status === "En Route") &&
            !assignedIds.includes(r._id)
        )
        .map((r) => ({
          id: r._id,
          type: r.role || "Responder",
          status: r.status,
          name: r.name,
          department: r.department,
        }));

      setAvailableResponders(available);

      
      const assignedVehicleIds = normalized.assignedVehicles.map((v) => v.id);
      const availableVehs = (vehiclesData || [])
        .filter(
          (v) => !assignedVehicleIds.includes(v._id) && v.status === "Available"
        )
        .map((v) => ({
          id: v._id,
          vehicleId: v.vehicleId || "Unknown",
          type: v.type || "Vehicle",
          status: v.status || "Available",
        }));

      setAvailableVehicles(availableVehs);
    } catch (err) {
      console.error("Failed to fetch incident:", err);
      setError(err.message || "Failed to load incident");
    } finally {
      setIsLoading(false);
    }
  };

  
  useEffect(() => {
    if (incidentId) {
      fetchIncidentData();
    }
  }, [incidentId]);

  
  useEffect(() => {
    const socket = socketService.connect(id);

    socket.on("incident-updated", (updatedIncident) => {
      if (updatedIncident._id === incidentId) {
        fetchIncidentData();
      }
    });

    socket.on("responder-updated", (updatedResponder) => {
      
      setAvailableResponders((prev) => {
        
        const exists = prev.find((r) => r.id === updatedResponder._id);

        
        const currentIncident = incident; 
        const assignedIds =
          currentIncident?.assignedResources.map((r) => r.id) || [];

        if (exists) {
          
          return prev.map((r) =>
            r.id === updatedResponder._id
              ? {
                  ...r,
                  status: updatedResponder.status,
                  name: updatedResponder.name,
                  department: updatedResponder.department,
                }
              : r
          );
        } else if (
          (updatedResponder.status === "Available" ||
            updatedResponder.status === "On Duty" ||
            updatedResponder.status === "En Route") &&
          !assignedIds.includes(updatedResponder._id) 
        ) {
          
          return [
            ...prev,
            {
              id: updatedResponder._id,
              type: updatedResponder.role || "Responder",
              status: updatedResponder.status,
              name: updatedResponder.name,
              department:
                updatedResponder.department ||
                updatedResponder.dept ||
                "Emergency",
            },
          ];
        }
        return prev;
      });

      
      setIncident((prev) => {
        if (!prev) return prev;

        
        
        
        const isAssigned = prev.assignedResources?.some(
          (r) => r.id === updatedResponder._id
        );

        if (isAssigned) {
          return {
            ...prev,
            assignedResources: prev.assignedResources.map((r) =>
              r.id === updatedResponder._id
                ? {
                    ...r,
                    status: updatedResponder.status,
                    name: updatedResponder.name,
                    department: updatedResponder.department,
                  }
                : r
            ),
          };
        }
        return prev;
      });
    });

    return () => {
      socket.off("responder-updated");
      socket.off("incident-updated");
    };
  }, [id, incidentId, incident]); 

  

  const handleSaveChanges = async () => {
    try {
      const updates = {
        type: formData.type,
        description: formData.description,
        priority: formData.priority,
      };

      const updated = await api.incidents.update(incidentId, updates);
      setIncident(normalizeIncident(updated));
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update incident:", error);
      alert("Failed to save changes");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Delete this incident permanently?")) {
      try {
        await api.incidents.delete(incidentId);
        navigate(`/app/${id}/dispatcher/incidents`);
      } catch (error) {
        console.error("Failed to delete incident:", error);
        alert("Failed to delete incident");
      }
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    setLoading(true);
    try {
      const updated = await api.incidents.update(incidentId, {
        status: newStatus,
      });
      setIncident(normalizeIncident(updated));
    } catch (error) {
      console.error("Failed to update status:", error);
      alert("Failed to update status");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmAssignment = async () => {
    if (selectedFleetIds.length === 0 && selectedVehicleIds.length === 0)
      return;

    try {
      let updated = incident;

      
      for (const responderId of selectedFleetIds) {
        updated = await api.incidents.assignResponder(incidentId, responderId);
      }

      
      for (const vehicleId of selectedVehicleIds) {
        try {
          updated = await api.incidents.assignVehicle(incidentId, vehicleId);
        } catch (e) {
          console.warn("Vehicle assignment API not available:", e);
        }
      }

      setIncident(normalizeIncident(updated));

      setShowAssignModal(false);
      setSelectedFleetIds([]);
      setSelectedVehicleIds([]);
      setSearchTerm("");
      setAssignmentTab("responders");

      
      fetchIncidentData();
    } catch (error) {
      console.error("Failed to assign:", error);
      alert("Failed to assign resources");
    }
  };

  const handleAddNote = async () => {
    if (!noteInput.trim()) return;

    try {
      const currentNotes = incident.notes || [];
      const newNote = {
        text: noteInput,
        timestamp: new Date().toISOString(),
        author: "Dispatcher",
      };

      const updated = await api.incidents.update(incidentId, {
        notes: [...currentNotes, newNote],
      });
      setIncident(updated);
      setNoteInput("");
    } catch (error) {
      console.error("Failed to add note:", error);
      alert("Failed to add note");
    }
  };

  
  const filteredUnits =
    assignmentTab === "responders"
      ? availableResponders.filter(
          (unit) =>
            unit.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            unit.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            unit.name?.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : availableVehicles.filter(
          (v) =>
            v.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            v.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            v.vehicleId?.toLowerCase().includes(searchTerm.toLowerCase())
        );

  const getStatusColor = (s) => {
    switch (s) {
      case "Resolved":
        return "bg-emerald-500";
      case "On Scene":
        return "bg-purple-500";
      case "En Route":
        return "bg-orange-500";
      case "Dispatched":
        return "bg-blue-500";
      default:
        return "bg-zinc-500";
    }
  };

  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
        <DispatcherSidebar />
        <main className="flex-1 ml-64 p-8 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-4" />
            <p className="text-zinc-500">Loading incident...</p>
          </div>
        </main>
      </div>
    );
  }

  
  if (error || !incident) {
    return (
      <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
        <DispatcherSidebar />
        <main className="flex-1 ml-64 p-8">
          <div className="mb-6">
            <Link
              to={`/app/${id}/dispatcher/incidents`}
              className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Incidents
            </Link>
          </div>
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-8 text-center">
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">
              Failed to Load Incident
            </h2>
            <p className="text-zinc-400">{error || "Incident not found"}</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <DispatcherSidebar />

      <main className="flex-1 ml-64 p-8">
        {}
        <div className="mb-6">
          <Link
            to={`/app/${id}/dispatcher/incidents`}
            className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Incidents
          </Link>
        </div>

        {}
        <header className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-8 flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span
                className={`px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider text-white ${getStatusColor(
                  incident.status
                )}`}
              >
                {incident.status}
              </span>
              <h1 className="text-3xl font-bold text-white">{incident.id}</h1>
            </div>
            <div className="flex items-center gap-4 text-sm text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Siren className="w-4 h-4 text-red-500" /> {incident.type}
              </span>
              <span className="w-1 h-1 rounded-full bg-zinc-700" />
              <span className="flex items-center gap-1.5 text-orange-400 font-medium">
                <AlertTriangle className="w-4 h-4" /> {incident.priority}
              </span>
              <span className="w-1 h-1 rounded-full bg-zinc-700" />
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> {incident.timeReceived}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleDelete}
              className="bg-red-500/10 hover:bg-red-500/20 text-red-500 px-4 py-2 rounded-lg font-medium text-sm border border-red-500/20 flex items-center gap-2 transition-colors"
            >
              <Trash2 className="w-4 h-4" /> Delete
            </button>
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium text-sm shadow-lg shadow-blue-900/20 transition-colors">
              Live Monitor
            </button>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-8">
          {}
          <div className="col-span-12 lg:col-span-8 space-y-8">
            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-500" /> Incident
                  Details
                </h2>
                {!isEditing ? (
                  <button
                    onClick={() => {
                      setFormData({ ...incident });
                      setIsEditing(true);
                    }}
                    className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsEditing(false)}
                      className="text-xs text-zinc-400 hover:text-white flex items-center gap-1"
                    >
                      <X className="w-3 h-3" /> Cancel
                    </button>
                    <button
                      onClick={handleSaveChanges}
                      className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                    >
                      <Save className="w-3 h-3" /> Save
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-8 mb-6">
                <div>
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 block">
                    Location
                  </label>
                  <div className="flex items-start gap-3 text-white bg-zinc-950 p-3 rounded-xl border border-zinc-800/50">
                    <MapPin className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                        className="w-full bg-zinc-900 border border-zinc-700 rounded p-1 text-sm outline-none focus:border-blue-500"
                      />
                    ) : (
                      <p className="font-medium">{incident.location}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 block">
                    Reporter
                  </label>
                  <div className="flex items-start gap-3 text-white bg-zinc-950 p-3 rounded-xl border border-zinc-800/50">
                    <User className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                    <div className="w-full">
                      {isEditing ? (
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={formData.reporterName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                reporterName: e.target.value,
                              })
                            }
                            className="w-full bg-zinc-900 border border-zinc-700 rounded p-1 text-sm outline-none focus:border-blue-500"
                            placeholder="Name"
                          />
                          <input
                            type="text"
                            value={formData.reporterPhone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                reporterPhone: e.target.value,
                              })
                            }
                            className="w-full bg-zinc-900 border border-zinc-700 rounded p-1 text-xs outline-none focus:border-blue-500"
                            placeholder="Phone"
                          />
                        </div>
                      ) : (
                        <>
                          <p className="font-medium">{incident.reporterName}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Phone className="w-3 h-3 text-zinc-500" />
                            <p className="text-xs text-zinc-400">
                              {incident.reporterPhone}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 block">
                  Situation
                </label>
                {isEditing ? (
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="w-full bg-zinc-950/50 border border-zinc-700 rounded-xl p-4 text-zinc-300 outline-none focus:border-blue-500 min-h-[100px]"
                  />
                ) : (
                  <p className="text-zinc-300 leading-relaxed bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/50">
                    {incident.description}
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 block">
                  Internal Notes
                </label>
                <div className="relative">
                  <textarea
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="Add dispatcher notes here..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-blue-500 outline-none min-h-[80px]"
                  />
                  <button
                    onClick={handleAddNote}
                    className="absolute bottom-3 right-3 p-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-white"
                  >
                    <Save className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <History className="w-5 h-5 text-zinc-500" /> Incident Timeline
              </h2>
              <div className="relative pl-4 space-y-6">
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-zinc-800" />
                {incident.timeline.map((log, i) => (
                  <div key={i} className="relative flex gap-4">
                    <div className="w-4 h-4 rounded-full bg-zinc-800 border-2 border-zinc-950 shrink-0 z-10 mt-1" />
                    <div>
                      <p className="text-sm text-zinc-300 font-medium">
                        {log.action}
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {log.time} • by {log.user}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {}
          <div className="col-span-12 lg:col-span-4 space-y-8">
            {}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                Lifecycle
              </h2>
              <div className="space-y-2">
                {STATUS_FLOW.map((step, index) => {
                  const currentIndex = STATUS_FLOW.indexOf(incident.status);
                  const isCurrent = index === currentIndex;
                  const isNext = index === currentIndex + 1;
                  return (
                    <button
                      key={step}
                      onClick={() => isNext && handleStatusUpdate(step)}
                      disabled={!isNext || loading}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                        isCurrent
                          ? "bg-blue-500/10 border-blue-500 text-white"
                          : index < currentIndex
                          ? "bg-zinc-950 border-zinc-800 text-zinc-500 opacity-60"
                          : isNext
                          ? "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-blue-500 hover:text-white"
                          : "bg-zinc-950 border-zinc-900 text-zinc-600 opacity-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            isCurrent
                              ? "bg-blue-500 animate-pulse"
                              : "bg-zinc-700"
                          }`}
                        />
                        <span className="font-medium text-sm">{step}</span>
                      </div>
                      {isCurrent && (
                        <span className="text-[10px] font-bold bg-blue-500 text-white px-2 py-0.5 rounded">
                          ACTIVE
                        </span>
                      )}
                      {loading && isNext && (
                        <Loader2 className="w-4 h-4 animate-spin text-zinc-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  Assigned Units
                </h2>
                <span className="text-xs text-zinc-500">
                  {incident.assignedResources.length} Deployed
                </span>
              </div>

              <div className="space-y-3 mb-4">
                {incident.assignedResources.map((res) => (
                  <div
                    key={res.id}
                    className="bg-zinc-950 border border-zinc-800 p-3 rounded-xl flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-zinc-900 p-2 rounded-lg">
                        <Truck className="w-4 h-4 text-zinc-400" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">
                          {res.name || res.id}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {res.type} • {res.department || "Unit"}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-1 rounded border bg-zinc-800 text-zinc-400 border-zinc-700">
                      {res.status}
                    </span>
                  </div>
                ))}
              </div>

              {}
              <button
                onClick={() => {
                  setSelectedFleetIds([]);
                  setSelectedVehicleIds([]);
                  setAssignmentTab("responders");
                  setSearchTerm("");
                  setShowAssignModal(true);
                }}
                className="w-full py-3 border border-dashed border-zinc-700 rounded-xl text-zinc-500 text-sm font-medium hover:border-zinc-500 hover:text-zinc-300 transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" /> Dispatch Unit
              </button>
            </div>
          </div>
        </div>
      </main>

      {}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            {}
            <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-500" /> Dispatch Units
              </h3>
              <button
                onClick={() => setShowAssignModal(false)}
                className="text-zinc-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {}
            <div className="p-4 border-b border-zinc-800">
              <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                <Search className="w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search units..."
                  className="bg-transparent text-sm text-white w-full outline-none placeholder:text-zinc-600"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              {}
              <div className="flex bg-zinc-950 p-1 rounded-lg border border-zinc-800 mt-3">
                <button
                  onClick={() => setAssignmentTab("responders")}
                  className={`flex-1 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                    assignmentTab === "responders"
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  Responders ({availableResponders.length})
                </button>
                <button
                  onClick={() => setAssignmentTab("vehicles")}
                  className={`flex-1 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                    assignmentTab === "vehicles"
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  Vehicles ({availableVehicles.length})
                </button>
              </div>
            </div>

            {}
            <div className="p-4 max-h-[50vh] overflow-y-auto space-y-2">
              {filteredUnits.length > 0 ? (
                filteredUnits.map((unit) => {
                  const isSelected =
                    assignmentTab === "responders"
                      ? selectedFleetIds.includes(unit.id)
                      : selectedVehicleIds.includes(unit.id);

                  const handleClick = () => {
                    if (assignmentTab === "responders") {
                      setSelectedFleetIds((prev) =>
                        prev.includes(unit.id)
                          ? prev.filter((id) => id !== unit.id)
                          : [...prev, unit.id]
                      );
                    } else {
                      setSelectedVehicleIds((prev) =>
                        prev.includes(unit.id)
                          ? prev.filter((id) => id !== unit.id)
                          : [...prev, unit.id]
                      );
                    }
                  };

                  return (
                    <div
                      key={unit.id}
                      onClick={handleClick}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? "bg-blue-500/10 border-blue-500"
                          : "bg-zinc-950 border-zinc-800 hover:border-zinc-600"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded border flex items-center justify-center ${
                            isSelected
                              ? "bg-blue-500 border-blue-500"
                              : "border-zinc-600"
                          }`}
                        >
                          {isSelected && (
                            <Check className="w-3 h-3 text-white" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">
                            {assignmentTab === "responders"
                              ? unit.name || "Unknown"
                              : unit.vehicleId || "Unknown"}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {unit.type}{" "}
                            {assignmentTab === "responders" &&
                              `• ${unit.department || "Responder"}`}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                          unit.status === "Available"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : unit.status === "On Duty"
                            ? "bg-amber-500/10 text-amber-400"
                            : "bg-zinc-500/10 text-zinc-400"
                        }`}
                      >
                        {unit.status}
                      </span>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-6 text-zinc-500">
                  <p className="text-sm">No available units found.</p>
                </div>
              )}
            </div>

            {}
            <div className="p-4 border-t border-zinc-800 bg-zinc-900 flex justify-end gap-3">
              <button
                onClick={() => setShowAssignModal(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmAssignment}
                disabled={
                  selectedFleetIds.length === 0 &&
                  selectedVehicleIds.length === 0
                }
                className="px-4 py-2 rounded-lg text-sm font-bold bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-900/20"
              >
                Confirm Dispatch (
                {selectedFleetIds.length + selectedVehicleIds.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
