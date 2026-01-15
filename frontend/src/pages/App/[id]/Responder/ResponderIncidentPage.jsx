import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../../../../utils/api";
import socketService from "../../../../utils/socket";
import {
  ArrowLeft,
  MapPin,
  Navigation,
  Shield,
  Flame,
  Activity,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Phone,
  Loader2,
  User,
  Anchor,
} from "lucide-react";
import ResponderSidebar from "../../../../components/Responder/ResponderSidebar";

export default function ResponderIncidentPage() {
  const { id, incidentId } = useParams();
  const [incident, setIncident] = useState(null);
  const [currentStatus, setCurrentStatus] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    fetchIncident();
    const socket = socketService.connect(id);

    socket.on("incident-updated", handleIncidentUpdate);

    return () => {
      socket.off("incident-updated", handleIncidentUpdate);
    };
  }, [incidentId, id]);

  const fetchIncident = async () => {
    try {
      setIsLoading(true);
      const data = await api.incidents.getById(incidentId);
      setIncident(data);
      setCurrentStatus(data.status);
    } catch (error) {
      console.error("Failed to fetch incident:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleIncidentUpdate = (data) => {
    if (data._id === incidentId || data.id === incidentId) {
      fetchIncident();
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    if (isUpdating) return;

    setIsUpdating(true);
    try {
      
      await api.incidents.update(incidentId, { status: newStatus });
      setCurrentStatus(newStatus);

      
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        const allResponders = await api.responders.getAll();
        
        const myResponder = allResponders.find(
          (r) =>
            String(r.userId?._id || r.userId) === String(user.id || user._id)
        );

        if (myResponder) {
          let responderStatus = newStatus;

          
          if (newStatus === "Dispatched") responderStatus = "Deployed";
          if (newStatus === "Resolved") responderStatus = "Available";
          

          await api.responders.update(myResponder._id, {
            status: responderStatus,
          });
        }
      }

      await fetchIncident();
    } catch (error) {
      console.error("Status update error:", error);
      alert("Failed to update status: " + error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  const openMaps = () => {
    if (!incident?.location?.coordinates) return;
    const { lat, lng } = incident.location.coordinates;
    const url = `https://www.google.com/maps?q=${lat},${lng}`;
    window.open(url, "_blank");
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "Fire":
        return <Flame className="w-6 h-6 text-red-400" />;
      case "Police":
        return <Shield className="w-6 h-6 text-indigo-400" />;
      case "Medical":
        return <Activity className="w-6 h-6 text-emerald-400" />;
      case "Coast Guard":
        return <Anchor className="w-6 h-6 text-cyan-400" />;
      default:
        return <AlertTriangle className="w-6 h-6 text-orange-400" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Critical":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      case "High":
        return "bg-orange-500/10 text-orange-400 border-orange-500/20";
      case "Medium":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
      default:
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex">
        <ResponderSidebar />
        <main className="flex-1 ml-64">
          <div className="p-12 flex items-center justify-center text-zinc-500">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        </main>
      </div>
    );
  }

  if (!incident) {
    return (
      <div className="min-h-screen bg-zinc-950 flex">
        <ResponderSidebar />
        <main className="flex-1 ml-64">
          <div className="p-12 text-center text-zinc-500">
            Incident not found
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <ResponderSidebar />

      <main className="flex-1 ml-64 p-6 lg:p-8">
        {}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-start gap-4">
            <Link
              to={`/app/${id}/responder/incidents`}
              className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors mt-1"
            >
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div
                  className={`p-3 rounded-xl border ${getPriorityColor(
                    incident.priority
                  )}`}
                >
                  {getTypeIcon(incident.type)}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white tracking-tight">
                    {incident.description || `${incident.type} Emergency`}
                  </h1>
                  <div className="flex items-center gap-3 text-sm text-zinc-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />{" "}
                      {formatTime(incident.createdAt)}
                    </span>
                    <span>•</span>
                    <span
                      className={`font-bold uppercase ${
                        incident.priority === "Critical"
                          ? "text-red-400"
                          : "text-orange-400"
                      }`}
                    >
                      {incident.priority} Priority
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {}
          <div
            className={`px-4 py-2 rounded-xl border ${
              currentStatus === "Resolved" || currentStatus === "Closed"
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                : "bg-orange-500/10 text-orange-400 border-orange-500/20"
            }`}
          >
            <p className="text-xs font-bold uppercase">{currentStatus}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {}
          <div className="lg:col-span-2 space-y-6">
            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-violet-500" />
                Location
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-zinc-300 font-medium mb-2">
                    {incident.location?.address || "Address unknown"}
                  </p>
                  {incident.location?.coordinates && (
                    <p className="text-sm text-zinc-500 font-mono">
                      {incident.location.coordinates.lat.toFixed(6)},{" "}
                      {incident.location.coordinates.lng.toFixed(6)}
                    </p>
                  )}
                </div>
                <button
                  onClick={openMaps}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <Navigation className="w-4 h-4" /> Open in Google Maps
                </button>
              </div>
            </div>

            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">
                Incident Details
              </h2>
              <p className="text-zinc-300 leading-relaxed">
                {incident.description || "No additional details provided."}
              </p>
            </div>

            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">
                Update Status
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {["Dispatched", "En Route", "On Scene", "Resolved"].map(
                  (status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusUpdate(status)}
                      disabled={isUpdating || currentStatus === status}
                      className={`py-3 px-4 rounded-xl text-sm font-bold transition-all border ${
                        currentStatus === status
                          ? "bg-violet-600 text-white border-violet-500"
                          : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-600 hover:text-white"
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      {status}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {}
          <div className="space-y-6">
            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4">
                Reporter
              </h2>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center">
                  <User className="w-5 h-5 text-zinc-500" />
                </div>
                <div>
                  <p className="font-semibold text-white">
                    {incident.reportedBy?.name || "Anonymous"}
                  </p>
                  <p className="text-xs text-zinc-500">Citizen</p>
                </div>
              </div>
              {incident.reportedBy?.email && (
                <div className="pt-3 border-t border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Contact</p>
                  <p className="text-sm text-zinc-300">
                    {incident.reportedBy.email}
                  </p>
                </div>
              )}
            </div>

            {}
            {incident.assignedResponders &&
              incident.assignedResponders.length > 0 && (
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                  <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4">
                    Assigned Team
                  </h2>
                  <div className="space-y-3">
                    {incident.assignedResponders.map((responder, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold text-sm">
                          {typeof responder === "string"
                            ? "?"
                            : responder.name?.[0] || "R"}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">
                            {typeof responder === "string"
                              ? "Responder"
                              : responder.name || "Unknown"}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {typeof responder === "string"
                              ? ""
                              : responder.dept || ""}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4">
                Timeline
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500">Reported</span>
                  <span className="text-zinc-300 font-mono text-xs">
                    {new Date(incident.createdAt).toLocaleTimeString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500">Last Updated</span>
                  <span className="text-zinc-300 font-mono text-xs">
                    {new Date(incident.updatedAt).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
