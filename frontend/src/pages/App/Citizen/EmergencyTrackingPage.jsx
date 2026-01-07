import React, { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Clock,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Navigation,
  Phone,
  FileText,
  ArrowLeft,
  Info,
  Siren,
  ShieldAlert,
  Wifi,
  WifiOff,
} from "lucide-react";
import { api } from "../../../utils/api";
import socketService from "../../../utils/socket";
import { Link, useParams } from "react-router-dom";

const STATUS_STEPS = [
  { id: "received", label: "Request Received", desc: "System processing" },
  { id: "dispatched", label: "Units Dispatched", desc: "Responders notified" },
  { id: "en_route", label: "En Route", desc: "Unit moving to location" },
  { id: "on_scene", label: "On Scene", desc: "Responders arrived" },
  { id: "resolved", label: "Resolved", desc: "Emergency closed" },
];

export default function EmergencyTrackingPage() {
  const { trackingId: urlTrackingId } = useParams();
  const [trackingId, setTrackingId] = useState(urlTrackingId || "");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isConnected, setIsConnected] = useState(false);

  const [incident, setIncident] = useState(null);

  useEffect(() => {
    if (urlTrackingId) {
      const fetchIncident = async () => {
        setIsLoading(true);
        setError("");
        try {
          const data = await api.incidents.track(urlTrackingId);
          setIncident(data);
        } catch {
          setError("Incident not found. Please check your tracking ID.");
          setIncident(null);
        } finally {
          setIsLoading(false);
        }
      };
      fetchIncident();
    }
  }, [urlTrackingId]);

  useEffect(() => {
    const socket = socketService.connect();

    const handleConnect = () => {
      setIsConnected(true);
    };

    const handleDisconnect = () => {
      setIsConnected(false);
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);

    if (socket.connected) {
      setIsConnected(true);
    }

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
    };
  }, []);

  useEffect(() => {
    if (!incident) return;

    const handleIncidentUpdated = (updatedIncident) => {
      if (updatedIncident._id === incident._id) {
        setIncident(updatedIncident);
      }
    };

    const handleIncidentDeleted = (deletedId) => {
      if (deletedId === incident._id) {
        setError("This incident has been deleted.");
        setIncident(null);
      }
    };

    socketService.on("incident-updated", handleIncidentUpdated);
    socketService.on("incident-deleted", handleIncidentDeleted);

    return () => {
      socketService.off("incident-updated", handleIncidentUpdated);
      socketService.off("incident-deleted", handleIncidentDeleted);
    };
  }, [incident]);

  const handleSearch = async () => {
    if (!trackingId.trim()) {
      setError("Please enter a tracking ID");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const data = await api.incidents.track(trackingId);
      setIncident(data);
    } catch {
      setError("Incident not found. Please check your tracking ID.");
      setIncident(null);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIndex = (status) => {
    const statusMap = {
      Received: 0,
      Dispatched: 1,
      "En Route": 2,
      "On Scene": 3,
      Resolved: 4,
    };
    return statusMap[status] || 0;
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 p-6 flex flex-col items-center">
      {}
      <header className="w-full max-w-2xl flex items-center justify-between mb-12">
        <Link
          to="/"
          className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              isConnected ? "bg-green-500 animate-pulse" : "bg-red-500"
            }`}
          />
          <span
            className={`text-xs uppercase tracking-widest ${
              isConnected ? "text-zinc-500" : "text-red-400"
            }`}
          >
            {isConnected ? "Live Updates Active" : "Reconnecting..."}
          </span>
        </div>
      </header>

      <main className="w-full max-w-2xl">
        {!incident ? (
          <div className="text-center mt-10 md:mt-20">
            <div className="w-20 h-20 bg-zinc-900 rounded-3xl border border-zinc-800 flex items-center justify-center mx-auto mb-8 shadow-2xl">
              <Search className="w-10 h-10 text-zinc-400" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
              Track Emergency
            </h1>
            <p className="text-zinc-500 mb-10 max-w-md mx-auto leading-relaxed">
              Enter the Tracking ID provided after your report submission to
              view real-time status updates from dispatch.
            </p>

            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                placeholder="#REQ-0000"
                className="w-full bg-zinc-900/50 border border-zinc-800 text-white pl-6 pr-32 py-4 rounded-2xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-700 text-lg font-mono uppercase tracking-wider"
                disabled={isLoading}
              />
              <button
                onClick={handleSearch}
                disabled={isLoading || !trackingId}
                className="absolute right-2 top-2 bottom-2 bg-white text-zinc-950 px-6 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "Track"
                )}
              </button>
            </div>

            {error && (
              <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <Siren className="w-24 h-24 text-blue-500" />
              </div>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1 block">
                      Active Incident
                    </span>
                    <h2 className="text-3xl font-bold text-white mb-1">
                      {incident.type}
                    </h2>
                    <p className="text-zinc-400 text-sm">
                      Priority: {incident.priority}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-zinc-600 text-xs font-mono mb-1">
                      TRACKING ID
                    </p>
                    <p className="text-xl font-mono font-bold text-white tracking-widest">
                      {incident._id}
                    </p>
                  </div>
                </div>

                {}
                <div className="flex items-center gap-3 bg-zinc-950/50 border border-zinc-800/50 p-3 rounded-xl w-fit">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <MapPin className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-zinc-200 text-sm font-medium">
                      {incident.location?.address || "Location not specified"}
                    </p>
                    {incident.location?.coordinates && (
                      <p className="text-emerald-500 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Location Confirmed
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {}
              <div className="md:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8">
                <h3 className="text-white font-bold mb-8 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-zinc-500" />
                  Live Status
                </h3>

                <div className="relative pl-4 space-y-8">
                  {}
                  <div className="absolute left-[27px] top-3 bottom-6 w-0.5 bg-zinc-800" />

                  {STATUS_STEPS.map((step, index) => {
                    const currentIndex = getStatusIndex(incident.status);
                    const isCompleted = index <= currentIndex;
                    const isCurrent = index === currentIndex;

                    return (
                      <div
                        key={step.id}
                        className="relative flex items-start gap-6"
                      >
                        {}
                        <div
                          className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors duration-500 ${
                            isCurrent
                              ? "bg-blue-600 border-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]"
                              : isCompleted
                              ? "bg-zinc-900 border-blue-600"
                              : "bg-zinc-950 border-zinc-800"
                          }`}
                        >
                          {isCompleted && (
                            <div
                              className={`w-2 h-2 rounded-full ${
                                isCurrent
                                  ? "bg-white animate-pulse"
                                  : "bg-blue-600"
                              }`}
                            />
                          )}
                        </div>

                        {}
                        <div
                          className={`${
                            isCurrent ? "scale-105 origin-left" : ""
                          } transition-transform duration-500`}
                        >
                          <h4
                            className={`font-bold text-lg leading-none mb-1 ${
                              isCurrent ? "text-white" : "text-zinc-400"
                            }`}
                          >
                            {step.label}
                          </h4>
                          <p className="text-zinc-600 text-xs">{step.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {}
              <div className="space-y-6">
                {}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6">
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-zinc-500" />
                    Instructions
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex gap-3 text-sm text-zinc-400">
                      <span className="text-blue-500 font-bold">•</span>
                      Stay at the location if safe.
                    </li>
                    <li className="flex gap-3 text-sm text-zinc-400">
                      <span className="text-blue-500 font-bold">•</span>
                      Keep phone line open for dispatch.
                    </li>
                    <li className="flex gap-3 text-sm text-zinc-400">
                      <span className="text-blue-500 font-bold">•</span>
                      Do not block access roads.
                    </li>
                  </ul>
                  <div className="mt-6 pt-4 border-t border-zinc-800">
                    <p className="text-xs text-zinc-500 mb-2">
                      Situation worsening?
                    </p>
                    <button className="w-full py-2 bg-red-500/10 text-red-500 font-bold text-sm rounded-xl hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center gap-2">
                      <Phone className="w-4 h-4" />
                      Call Emergency Hotline
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
