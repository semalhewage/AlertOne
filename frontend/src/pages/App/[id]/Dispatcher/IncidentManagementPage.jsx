import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Clock,
  User,
  Phone,
  FileText,
  Truck,
  AlertTriangle,
  History,
  Siren,
  Save,
  Loader2,
  Trash2,
  Edit2,
  X,
  Plus,
  Check,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";

const MOCK_DATA = {
  id: "INC-302",
  type: "Fire",
  priority: "Critical",
  status: "Dispatched",
  timeReceived: "10:23 AM",
  location: "Grand Hotel, 45 Queen St",
  description:
    "Report of smoke on the 4th floor. Fire alarm active. Possible entrapment.",
  reporterName: "Sarah Jenkins",
  reporterPhone: "+1 (555) 019-2834",
  assignedResources: [
    { id: "F-10", type: "Engine", status: "En Route" },
    { id: "F-12", type: "Ladder", status: "En Route" },
  ],
  timeline: [
    { time: "10:23 AM", action: "Emergency Received", user: "System" },
    { time: "10:24 AM", action: "Incident Created", user: "Dispatcher JD" },
  ],
};

const AVAILABLE_FLEET = [
  { id: "P-20", type: "Police Patrol", status: "Available" },
  { id: "P-22", type: "Police Patrol", status: "Available" },
  { id: "A-01", type: "Ambulance", status: "Available" },
  { id: "A-05", type: "Ambulance", status: "Busy" },
  { id: "F-99", type: "Hazmat Unit", status: "Available" },
  { id: "C-01", type: "Chief Vehicle", status: "Available" },
];

const STATUS_FLOW = [
  "Received",
  "Dispatched",
  "En Route",
  "On Scene",
  "Resolved",
];

export default function IncidentManagementPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // State
  const [incident, setIncident] = useState(MOCK_DATA);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [noteInput, setNoteInput] = useState("");

  // Resource Assignment State
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedFleetIds, setSelectedFleetIds] = useState([]);

  // Temporary state for the edit form
  const [formData, setFormData] = useState({ ...MOCK_DATA });

  // --- ACTIONS ---

  // 1. Enter Edit Mode
  const handleEditClick = () => {
    setFormData({ ...incident });
    setIsEditing(true);
  };

  // 2. Save Changes (Update)
  const handleSaveChanges = () => {
    setIncident({
      ...formData,
      timeline: [
        {
          time: getCurrentTime(),
          action: "Incident details updated",
          user: "Dispatcher JD",
        },
        ...incident.timeline,
      ],
    });
    setIsEditing(false);
  };

  // 3. Delete Incident
  const handleDelete = () => {
    if (window.confirm("Delete this incident permanently?")) {
      navigate("/dispatcher/incidents");
    }
  };

  // 4. Status Update
  const handleStatusUpdate = (newStatus) => {
    setLoading(true);
    setTimeout(() => {
      setIncident((prev) => ({
        ...prev,
        status: newStatus,
        timeline: [
          {
            time: getCurrentTime(),
            action: `Status changed to ${newStatus}`,
            user: "Dispatcher JD",
          },
          ...prev.timeline,
        ],
      }));
      setLoading(false);
    }, 500);
  };

  // 5. Open Assignment Modal
  const openAssignModal = () => {
    setSelectedFleetIds([]); // Reset selection
    setShowAssignModal(true);
  };

  // 6. Confirm Assignment
  const handleConfirmAssignment = () => {
    if (selectedFleetIds.length === 0) return;

    const newResources = AVAILABLE_FLEET.filter((unit) =>
      selectedFleetIds.includes(unit.id)
    ).map((unit) => ({
      ...unit,
      status: "Dispatched", // Auto-set status to dispatched upon assignment
    }));

    setIncident((prev) => ({
      ...prev,
      assignedResources: [...prev.assignedResources, ...newResources],
      status: "Dispatched", // Auto-update incident status if needed
      timeline: [
        {
          time: getCurrentTime(),
          action: `Assigned ${newResources.length} new unit(s): ${newResources
            .map((u) => u.id)
            .join(", ")}`,
          user: "Dispatcher JD",
        },
        ...prev.timeline,
      ],
    }));

    setShowAssignModal(false);
  };

  // 7. Toggle Unit Selection
  const toggleUnitSelection = (unitId) => {
    setSelectedFleetIds((prev) =>
      prev.includes(unitId)
        ? prev.filter((id) => id !== unitId)
        : [...prev, unitId]
    );
  };

  // 8. Add Note
  const handleAddNote = () => {
    if (!noteInput.trim()) return;
    setIncident((prev) => ({
      ...prev,
      timeline: [
        {
          time: getCurrentTime(),
          action: `Note: ${noteInput}`,
          user: "Dispatcher JD",
        },
        ...prev.timeline,
      ],
    }));
    setNoteInput("");
  };

  // Helper
  const getCurrentTime = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  // Styles
  const getStatusColor = (s) => {
    if (s === "Resolved") return "bg-emerald-500";
    if (s === "On Scene") return "bg-purple-500";
    if (s === "En Route") return "bg-orange-500";
    if (s === "Dispatched") return "bg-blue-500";
    return "bg-zinc-500";
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex relative">
      <DispatcherSidebar />

      <main className="flex-1 ml-64 p-8">
        {/* Navigation */}
        <div className="mb-6">
          <Link
            to="/dispatcher/incidents"
            className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Incidents
          </Link>
        </div>

        {/* Header */}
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
              className="bg-red-500/10 hover:bg-red-500/20 text-red-500 px-4 py-2 rounded-lg font-medium text-sm border border-red-500/20 flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" /> Delete
            </button>
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium text-sm shadow-lg shadow-blue-900/20">
              Live Monitor
            </button>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-8">
          {/* LEFT: Details & Form */}
          <div className="col-span-12 lg:col-span-8 space-y-8">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-500" /> Incident
                  Details
                </h2>
                {!isEditing ? (
                  <button
                    onClick={handleEditClick}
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
                {/* Location Input */}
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

                {/* Reporter Input */}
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

              {/* Description Input */}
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

              {/* Notes */}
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

            {/* Timeline */}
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

          {/* RIGHT: Status & Resources */}
          <div className="col-span-12 lg:col-span-4 space-y-8">
            {/* Lifecycle */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                Lifecycle
              </h2>
              <div className="space-y-2">
                {STATUS_FLOW.map((step, index) => {
                  const currentIndex = STATUS_FLOW.indexOf(incident.status);
                  const isPast = index < currentIndex;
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
                          : isPast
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

            {/* Resources */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  Assigned Units
                </h2>
                <button className="text-xs text-blue-400 hover:text-white">
                  Manage
                </button>
              </div>

              <div className="space-y-3">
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
                        <p className="text-sm font-bold text-white">{res.id}</p>
                        <p className="text-xs text-zinc-500">{res.type}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-1 rounded border bg-zinc-800 text-zinc-400 border-zinc-700">
                      {res.status}
                    </span>
                  </div>
                ))}

                <button
                  onClick={openAssignModal}
                  className="w-full py-3 border border-dashed border-zinc-700 rounded-xl text-zinc-500 text-sm font-medium hover:border-zinc-500 hover:text-zinc-300 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Assign Resource
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- RESOURCE ASSIGNMENT MODAL --- */}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-zinc-800 flex justify-between items-center">
              <h3 className="font-bold text-white">Select Units to Assign</h3>
              <button
                onClick={() => setShowAssignModal(false)}
                className="text-zinc-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 max-h-[60vh] overflow-y-auto space-y-2">
              {AVAILABLE_FLEET.filter(
                (unit) =>
                  !incident.assignedResources.find((r) => r.id === unit.id)
              ).map((unit) => (
                <div
                  key={unit.id}
                  onClick={() => toggleUnitSelection(unit.id)}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                    selectedFleetIds.includes(unit.id)
                      ? "bg-blue-500/10 border-blue-500"
                      : "bg-zinc-950 border-zinc-800 hover:border-zinc-600"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded border flex items-center justify-center ${
                        selectedFleetIds.includes(unit.id)
                          ? "bg-blue-500 border-blue-500"
                          : "border-zinc-600"
                      }`}
                    >
                      {selectedFleetIds.includes(unit.id) && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{unit.id}</p>
                      <p className="text-xs text-zinc-500">{unit.type}</p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                      unit.status === "Available"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    {unit.status}
                  </span>
                </div>
              ))}

              {AVAILABLE_FLEET.filter(
                (unit) =>
                  !incident.assignedResources.find((r) => r.id === unit.id)
              ).length === 0 && (
                <p className="text-center text-zinc-500 py-4">
                  No available units to assign.
                </p>
              )}
            </div>

            <div className="p-4 border-t border-zinc-800 bg-zinc-900 flex justify-end gap-3">
              <button
                onClick={() => setShowAssignModal(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmAssignment}
                disabled={selectedFleetIds.length === 0}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Assignment ({selectedFleetIds.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
