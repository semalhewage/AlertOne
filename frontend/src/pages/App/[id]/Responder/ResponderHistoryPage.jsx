import React from "react";
import {
  Calendar,
  Clock,
  BarChart3,
  FileText,
  ChevronRight,
  Download,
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
    date: "Oct 21, 2025",
    hours: "12h 15m",
    incidents: 8,
    status: "Complete",
  },
];

export default function ResponderHistoryPage() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <ResponderSidebar />

      <main className="flex-1 ml-64 p-6 lg:p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-white">
            History & Performance
          </h1>
          <button className="flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300">
            <Download className="w-4 h-4" /> Export Report
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Clock className="w-5 h-5 text-blue-500" />
              </div>
              <h3 className="text-sm font-bold text-zinc-400">Avg. Response</h3>
            </div>
            <p className="text-3xl font-bold text-white">4m 12s</p>
            <p className="text-xs text-emerald-500 mt-1">
              ↓ 12% faster than avg
            </p>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <FileText className="w-5 h-5 text-purple-500" />
              </div>
              <h3 className="text-sm font-bold text-zinc-400">
                Incidents (30d)
              </h3>
            </div>
            <p className="text-3xl font-bold text-white">42</p>
            <p className="text-xs text-zinc-500 mt-1">1.4 per shift</p>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <BarChart3 className="w-5 h-5 text-orange-500" />
              </div>
              <h3 className="text-sm font-bold text-zinc-400">Hours On Duty</h3>
            </div>
            <p className="text-3xl font-bold text-white">164h</p>
            <p className="text-xs text-zinc-500 mt-1">This Month</p>
          </div>
        </div>

        {/* Shift History List */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-zinc-800 bg-zinc-900/50">
            <h3 className="font-bold text-white">Recent Shifts</h3>
          </div>
          <div className="divide-y divide-zinc-800">
            {PAST_SHIFTS.map((shift) => (
              <div
                key={shift.id}
                className="p-4 flex items-center justify-between hover:bg-zinc-900/50 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-zinc-500" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">{shift.date}</p>
                    <p className="text-xs text-zinc-500">
                      {shift.hours} On Duty
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">
                      {shift.incidents} Incidents
                    </p>
                    <p className="text-xs text-emerald-500">{shift.status}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-white transition-colors" />
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 text-center border-t border-zinc-800">
            <button className="text-xs font-bold text-zinc-500 hover:text-white transition-colors">
              View All History
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
