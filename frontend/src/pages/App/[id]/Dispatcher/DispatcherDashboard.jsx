import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion"; // Added for animation
import {
  Bell,
  Siren,
  Radio,
  MapPin,
  Clock,
  Phone,
  Truck,
  Flame,
  Activity,
  AlertOctagon,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";

// --- Mock Data ---
const INCOMING_REQUESTS = [
  {
    id: "REQ-9921",
    type: "Medical",
    location: "42 Wallaby Way",
    time: "Just now",
  },
  {
    id: "REQ-9920",
    type: "Fire",
    location: "Industrial Zone B",
    time: "2m ago",
  },
];

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export default function DispatcherDashboard() {
  const { id } = useParams();

  const StatCard = ({ title, value, icon: Icon, colorClass, borderClass }) => (
    <motion.div
      variants={itemVariants}
      className={`bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl flex items-center justify-between group hover:${borderClass} transition-colors`}
    >
      <div>
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">
          {title}
        </p>
        <p className="text-3xl font-bold text-white mt-1">{value}</p>
      </div>
      <div
        className={`p-3 rounded-xl ${colorClass} group-hover:bg-opacity-100 group-hover:text-white transition-all bg-opacity-10`}
      >
        <Icon className="w-6 h-6" />
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <DispatcherSidebar />
      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-2xl font-bold text-white mb-1">
              Command Center
            </h1>
            <p className="text-zinc-500">
              Center ID: {id} • System Status: Operational
            </p>
          </motion.div>
          <button className="p-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </button>
        </header>

        {/* Animated Content Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard
              title="Active Incidents"
              value="12"
              icon={Siren}
              colorClass="bg-red-500 text-red-500"
              borderClass="border-red-500/50"
            />
            <StatCard
              title="Available Units"
              value="8"
              icon={Truck}
              colorClass="bg-emerald-500 text-emerald-500"
              borderClass="border-emerald-500/50"
            />
            <StatCard
              title="Pending Reports"
              value="5"
              icon={Radio}
              colorClass="bg-blue-500 text-blue-500"
              borderClass="border-blue-500/50"
            />
            <StatCard
              title="Avg Response"
              value="4m"
              icon={Clock}
              colorClass="bg-yellow-500 text-yellow-500"
              borderClass="border-yellow-500/50"
            />
          </div>

          <div className="grid grid-cols-12 gap-6">
            {/* Live Feed */}
            <motion.div
              variants={itemVariants}
              className="col-span-8 bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6"
            >
              <h3 className="font-bold text-white mb-6 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />{" "}
                Live Feed
              </h3>
              <div className="space-y-4">
                {INCOMING_REQUESTS.map((req, index) => (
                  <motion.div
                    key={req.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-full ${
                          req.type === "Fire"
                            ? "bg-red-500/10 text-red-500"
                            : "bg-blue-500/10 text-blue-500"
                        }`}
                      >
                        {req.type === "Fire" ? (
                          <Flame className="w-5 h-5" />
                        ) : (
                          <Activity className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">
                          {req.type} Emergency
                        </h4>
                        <p className="text-xs text-zinc-500 flex items-center gap-2 mt-1">
                          <MapPin className="w-3 h-3" /> {req.location}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-zinc-500 font-mono">
                        {req.time}
                      </span>
                      <Link
                        to={`/app/${id}/dispatcher/incident/new`}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-colors"
                      >
                        Dispatch
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Panel: Actions & Alerts */}
            <div className="col-span-4 space-y-6">
              <motion.div
                variants={itemVariants}
                className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6"
              >
                <h3 className="font-bold text-white mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to={`/app/${id}/dispatcher/incident/new`}
                    className="p-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-center transition-colors group"
                  >
                    <Siren className="w-6 h-6 mx-auto mb-2 text-red-500 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold text-white">
                      New Incident
                    </span>
                  </Link>
                  <Link
                    to={`/app/${id}/dispatcher/map`}
                    className="p-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-center transition-colors group"
                  >
                    <MapPin className="w-6 h-6 mx-auto mb-2 text-emerald-500 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold text-white">
                      Live Map
                    </span>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="p-4 bg-orange-500/5 border border-orange-500/20 rounded-xl flex items-start gap-3"
              >
                <AlertOctagon className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-orange-400 font-bold text-sm">
                    System Alert
                  </h4>
                  <p className="text-zinc-400 text-xs mt-1">
                    High call volume in North Sector.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
