import React from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  ChevronRight,
  CheckCircle2,
  History,
} from "lucide-react";
import ResponderSidebar from "../../../../components/Responder/ResponderSidebar";

const PAST_SHIFTS = [
  {
    id: 1,
    date: "Oct 24, 2025",
    hours: "12h 00m",
    incidents: 5,
    status: "Complete",
  },
  {
    id: 2,
    date: "Oct 23, 2025",
    hours: "11h 45m",
    incidents: 3,
    status: "Complete",
  },
  {
    id: 3,
    date: "Oct 22, 2025",
    hours: "12h 00m",
    incidents: 7,
    status: "Complete",
  },
  {
    id: 4,
    date: "Oct 20, 2025",
    hours: "10h 30m",
    incidents: 2,
    status: "Complete",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

export default function ResponderHistoryPage() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <ResponderSidebar />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-2xl">
            <History className="w-6 h-6 text-zinc-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Shift History</h1>
            <p className="text-zinc-500 text-sm">
              Record of previous duty cycles.
            </p>
          </div>
        </div>

        {/* List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden"
        >
          {PAST_SHIFTS.map((shift) => (
            <motion.div
              key={shift.id}
              variants={itemVariants}
              className="p-5 border-b border-zinc-800 last:border-0 flex items-center justify-between hover:bg-zinc-900/50 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-zinc-500" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{shift.date}</p>
                  <p className="text-xs text-zinc-500">{shift.hours} On Duty</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-bold text-white">
                    {shift.incidents} Incidents
                  </p>
                  <div className="flex items-center gap-1 justify-end mt-0.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    <p className="text-xs text-emerald-500 font-bold">
                      {shift.status}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-white transition-colors" />
              </div>
            </motion.div>
          ))}
          <div className="p-4 bg-zinc-950/50 text-center">
            <button className="text-xs text-zinc-500 hover:text-white font-bold transition-colors">
              Load Older Shifts
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
