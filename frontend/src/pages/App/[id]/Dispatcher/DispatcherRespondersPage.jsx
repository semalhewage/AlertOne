import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion"; // Animation
import {
  Search,
  User,
  Phone,
  MapPin,
  Shield,
  Flame,
  Activity,
  MessageSquare,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";

// --- Mock Data ---
const RESPONDERS = [
  {
    id: "P-104",
    name: "Sgt. John Miller",
    rank: "Sergeant",
    service: "Police",
    status: "Active",
    location: "Downtown Sector",
    phone: "555-0101",
  },
  {
    id: "P-105",
    name: "Off. Sarah Chen",
    rank: "Officer",
    service: "Police",
    status: "Available",
    location: "North Precinct",
    phone: "555-0102",
  },
  {
    id: "F-402",
    name: "Capt. Mike Ross",
    rank: "Captain",
    service: "Fire",
    status: "Busy",
    location: "INC-302 Scene",
    phone: "555-0201",
  },
  {
    id: "M-201",
    name: "Para. Emily White",
    rank: "Paramedic",
    service: "Medical",
    status: "Active",
    location: "Hospital Route",
    phone: "555-0301",
  },
];

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function DispatcherRespondersPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [filterService, setFilterService] = useState("All");

  const filteredResponders = RESPONDERS.filter(
    (r) => filterService === "All" || r.service === filterService
  );

  const getServiceColor = (service) => {
    switch (service) {
      case "Fire":
        return "text-red-400 bg-red-500/10 border-red-500/20";
      case "Police":
        return "text-blue-400 bg-blue-500/10 border-blue-500/20";
      case "Medical":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      default:
        return "text-zinc-400 bg-zinc-500/10 border-zinc-500/20";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Available":
        return "text-emerald-500";
      case "Active":
        return "text-blue-500";
      case "Busy":
        return "text-orange-500";
      default:
        return "text-zinc-500";
    }
  };

  const handleMessageClick = (responderId) => {
    // Navigates to the messaging page with the specific chat open
    navigate(`/app/${id}/dispatcher/messages?chat=${responderId}`);
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <DispatcherSidebar />

      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              Unit Personnel
            </h1>
            <p className="text-zinc-500">
              Manage responder status and communications.
            </p>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-2 rounded-2xl mb-6 flex gap-2 w-fit">
          {["All", "Police", "Fire", "Medical"].map((svc) => (
            <button
              key={svc}
              onClick={() => setFilterService(svc)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterService === svc
                  ? "bg-zinc-800 text-white shadow-lg"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              {svc}
            </button>
          ))}
        </div>

        {/* Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredResponders.map((responder) => (
            <motion.div
              key={responder.id}
              variants={itemVariants}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 hover:border-zinc-700 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
                      <User className="w-6 h-6 text-zinc-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm">
                        {responder.name}
                      </h3>
                      <p className="text-xs text-zinc-500">
                        {responder.rank} • {responder.id}
                      </p>
                    </div>
                  </div>
                  <div
                    className={`p-2 rounded-lg border ${getServiceColor(
                      responder.service
                    )}`}
                  >
                    {responder.service === "Fire" ? (
                      <Flame className="w-4 h-4" />
                    ) : responder.service === "Police" ? (
                      <Shield className="w-4 h-4" />
                    ) : (
                      <Activity className="w-4 h-4" />
                    )}
                  </div>
                </div>

                <div className="space-y-3 mb-6 p-3 bg-zinc-950/50 rounded-xl border border-zinc-800/50">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Status</span>
                    <span
                      className={`font-bold ${getStatusColor(
                        responder.status
                      )}`}
                    >
                      {responder.status}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500 flex items-center gap-2">
                      <MapPin className="w-3 h-3" /> Location
                    </span>
                    <span className="text-zinc-300">{responder.location}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500 flex items-center gap-2">
                      <Phone className="w-3 h-3" /> Contact
                    </span>
                    <span className="text-zinc-300 font-mono">
                      {responder.phone}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleMessageClick(responder.id)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all"
              >
                <MessageSquare className="w-4 h-4" /> Message Responder
              </button>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
