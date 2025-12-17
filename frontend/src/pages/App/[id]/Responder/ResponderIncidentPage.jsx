import React, { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Navigation,
  Phone,
  Shield,
  Flame,
  Activity,
  Clock,
  CheckCircle2,
  MessageSquare,
  Send,
  User,
  Truck,
  AlertTriangle,
  Siren,
  Radio,
} from "lucide-react";
import ResponderSidebar from "../../../../components/Responder/ResponderSidebar";

// --- Mock Data ---
const MOCK_INCIDENT = {
  id: "INC-302",
  type: "Fire",
  priority: "Critical",
  status: "Dispatched",
  time: "10:23 AM",
  location: "Grand Hotel, 45 Queen St",
  lat: 40.7128,
  lng: -74.006,
  description:
    "Report of smoke on the 4th floor. Fire alarm active. Possible entrapment in Room 402.",
  dispatcherNotes:
    "Building manager is waiting at the main entrance. Master keys available.",
  team: [
    { id: "F-10", type: "Engine", status: "En Route" },
    { id: "F-12", type: "Ladder", status: "Dispatched" },
    { id: "A-42", type: "Ambulance", status: "On Scene" },
  ],
  chat: [
    {
      id: 1,
      sender: "Dispatcher",
      msg: "Be advised, heavy traffic on Main St.",
      time: "10:24 AM",
    },
    {
      id: 2,
      sender: "You",
      msg: "Copy, taking alternate route via 5th Ave.",
      time: "10:25 AM",
    },
  ],
};

export default function ResponderIncidentPage() {
  const { id } = useParams();
  const [incident, setIncident] = useState(MOCK_INCIDENT);
  const [status, setStatus] = useState("Dispatched");
  const [messages, setMessages] = useState(MOCK_INCIDENT.chat);
  const [newMessage, setNewMessage] = useState("");
  const chatEndRef = useRef(null);

  // Scroll to bottom of chat on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle Status Update
  const handleStatusUpdate = (newStatus) => {
    // In real app: Emit WebSocket event
    setStatus(newStatus);

    // Add system log to chat
    const sysMsg = {
      id: Date.now(),
      sender: "System",
      msg: `Status updated to: ${newStatus.toUpperCase()}`,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, sysMsg]);
  };

  // Handle Send Message
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      id: Date.now(),
      sender: "You",
      msg: newMessage,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, msg]);
    setNewMessage("");

    // Simulate Dispatcher Reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "Dispatcher",
          msg: "Copy that. Unit P-104 is also en route for traffic control.",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }, 2000);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "Fire":
        return <Flame className="w-6 h-6 text-red-400" />;
      case "Police":
        return <Shield className="w-6 h-6 text-blue-400" />;
      case "Medical":
        return <Activity className="w-6 h-6 text-emerald-400" />;
      default:
        return <Siren className="w-6 h-6 text-zinc-400" />;
    }
  };

  const openMaps = () => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${incident.lat},${incident.lng}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <ResponderSidebar />

      <main className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-zinc-900 border-b border-zinc-800 p-4 lg:p-6 shrink-0 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/responder"
              className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  {incident.type} Emergency
                </h1>
                <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-zinc-800 text-zinc-400 border border-zinc-700">
                  {id || "INC-302"}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-500 mt-1">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Reported: {incident.time}
                </span>
                <span className="w-1 h-1 rounded-full bg-zinc-700" />
                <span className="text-red-500 font-bold uppercase">
                  {incident.priority} Priority
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 ${
                status === "On Scene"
                  ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                  : status === "En Route"
                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  : "bg-zinc-800 text-zinc-400"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  status === "Dispatched"
                    ? "bg-zinc-500"
                    : "bg-current animate-pulse"
                }`}
              />
              {status}
            </div>
          </div>
        </header>

        {/* Content Grid */}
        <div className="flex-1 overflow-hidden grid grid-cols-12">
          {/* LEFT PANEL: Details & Actions */}
          <div className="col-span-12 lg:col-span-7 p-6 overflow-y-auto custom-scrollbar space-y-6">
            {/* Quick Actions (Status) */}
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => handleStatusUpdate("En Route")}
                disabled={status !== "Dispatched"}
                className={`py-4 rounded-xl font-bold text-sm flex flex-col items-center gap-2 transition-all ${
                  status === "En Route"
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20 ring-2 ring-blue-500 ring-offset-2 ring-offset-zinc-950"
                    : status === "Dispatched"
                    ? "bg-zinc-800 hover:bg-zinc-700 text-white"
                    : "bg-zinc-900 text-zinc-600 cursor-not-allowed"
                }`}
              >
                <Truck className="w-5 h-5" /> En Route
              </button>

              <button
                onClick={() => handleStatusUpdate("On Scene")}
                disabled={status !== "En Route"}
                className={`py-4 rounded-xl font-bold text-sm flex flex-col items-center gap-2 transition-all ${
                  status === "On Scene"
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-500/20 ring-2 ring-purple-500 ring-offset-2 ring-offset-zinc-950"
                    : status === "En Route"
                    ? "bg-zinc-800 hover:bg-zinc-700 text-white"
                    : "bg-zinc-900 text-zinc-600 cursor-not-allowed"
                }`}
              >
                <MapPin className="w-5 h-5" /> On Scene
              </button>

              <button
                onClick={() => {
                  if (window.confirm("Complete assignment?"))
                    handleStatusUpdate("Completed");
                }}
                className="bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-500 border border-emerald-600/20 py-4 rounded-xl font-bold text-sm flex flex-col items-center gap-2 transition-all"
              >
                <CheckCircle2 className="w-5 h-5" /> Complete
              </button>
            </div>

            {/* Location Card */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">
                  Location
                </h2>
                <button
                  onClick={openMaps}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
                >
                  <Navigation className="w-4 h-4" /> Start GPS
                </button>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                  <MapPin className="w-6 h-6 text-zinc-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {incident.location}
                  </h3>
                  <p className="text-zinc-500 text-sm mt-1">
                    Lat: {incident.lat}, Lng: {incident.lng}
                  </p>
                </div>
              </div>
              {/* Fake Map Preview */}
              <div className="mt-4 h-32 w-full bg-zinc-800 rounded-xl flex items-center justify-center border border-zinc-700/50 overflow-hidden relative">
                <div className="absolute inset-0 opacity-20 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/-74.0060,40.7128,14,0,0/600x200@2x?access_token=pk.123')] bg-cover bg-center" />
                <span className="text-xs text-zinc-500 z-10">Map Preview</span>
              </div>
            </div>

            {/* Description & Notes */}
            <div className="space-y-4">
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-3">
                  Situation
                </h2>
                <p className="text-white text-lg leading-relaxed">
                  {incident.description}
                </p>
              </div>

              {incident.dispatcherNotes && (
                <div className="bg-orange-500/5 border border-orange-500/20 rounded-2xl p-6">
                  <h2 className="text-sm font-bold text-orange-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> Dispatcher Notes
                  </h2>
                  <p className="text-zinc-300 italic">
                    "{incident.dispatcherNotes}"
                  </p>
                </div>
              )}
            </div>

            {/* Team */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4">
                Assigned Team
              </h2>
              <div className="space-y-3">
                {incident.team.map((unit) => (
                  <div
                    key={unit.id}
                    className="flex items-center justify-between p-3 bg-zinc-950 rounded-xl border border-zinc-800"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-zinc-500">
                        <Truck className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-white text-sm">
                          {unit.id}
                        </p>
                        <p className="text-xs text-zinc-500">{unit.type}</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-zinc-400 bg-zinc-900 px-2 py-1 rounded">
                      {unit.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Communication */}
          <div className="col-span-12 lg:col-span-5 border-l border-zinc-800 bg-zinc-900/30 flex flex-col h-full">
            <div className="p-4 border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-sm flex justify-between items-center">
              <h2 className="font-bold text-white flex items-center gap-2">
                <Radio className="w-4 h-4 text-blue-500" />
                Dispatch Channel
              </h2>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs text-emerald-500 font-bold uppercase">
                  Live
                </span>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-zinc-950/50">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    m.sender === "You" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                      m.sender === "System"
                        ? "bg-zinc-800/50 text-zinc-400 border border-zinc-700/50 text-center text-xs w-full max-w-none"
                        : m.sender === "You"
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-zinc-800 text-zinc-200 rounded-bl-none border border-zinc-700"
                    }`}
                  >
                    {m.sender !== "You" && m.sender !== "System" && (
                      <p className="text-[10px] font-bold opacity-50 mb-1 uppercase">
                        {m.sender}
                      </p>
                    )}
                    <p>{m.msg}</p>
                  </div>
                  {m.sender !== "System" && (
                    <span className="text-[10px] text-zinc-600 mt-1 px-1">
                      {m.time}
                    </span>
                  )}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-zinc-800 bg-zinc-900">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type message to dispatch..."
                  className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-zinc-600"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
