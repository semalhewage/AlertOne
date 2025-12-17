import React, { useState } from "react";
import {
  User,
  Truck,
  Shield,
  Award,
  Clock,
  LogOut,
  Settings,
  Bell,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import ResponderSidebar from "../../../../components/Responder/ResponderSidebar";

export default function ResponderProfilePage() {
  const [isOnDuty, setIsOnDuty] = useState(true);
  const [vehicleId, setVehicleId] = useState("P-104");

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <ResponderSidebar />

      <main className="flex-1 ml-64 p-6 lg:p-8">
        {/* Header */}
        <h1 className="text-2xl font-bold text-white mb-8">
          Responder Profile
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT: Identity Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-center relative overflow-hidden">
              <div className="w-24 h-24 bg-zinc-800 rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-zinc-900 shadow-xl">
                <User className="w-10 h-10 text-zinc-400" />
              </div>
              <h2 className="text-xl font-bold text-white">Sgt. John Miller</h2>
              <p className="text-zinc-500 text-sm mb-4">
                Police Sergeant • Badge #4922
              </p>

              <div className="flex justify-center gap-2 mb-6">
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold border border-blue-500/20">
                  Swat Certified
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                  K-9 Unit
                </span>
              </div>

              <button className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-sm font-bold text-white transition-colors flex items-center justify-center gap-2">
                <Settings className="w-4 h-4" /> Edit Details
              </button>
            </div>

            {/* Shift Control */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4">
                Shift Control
              </h3>
              <div className="flex items-center justify-between mb-4">
                <span className="text-white font-medium">Status</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    isOnDuty
                      ? "bg-emerald-500/10 text-emerald-500"
                      : "bg-zinc-800 text-zinc-500"
                  }`}
                >
                  {isOnDuty ? "ON DUTY" : "OFF DUTY"}
                </span>
              </div>
              <button
                onClick={() => setIsOnDuty(!isOnDuty)}
                className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  isOnDuty
                    ? "bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20"
                    : "bg-emerald-600 text-white hover:bg-emerald-500"
                }`}
              >
                {isOnDuty ? (
                  <LogOut className="w-4 h-4" />
                ) : (
                  <Clock className="w-4 h-4" />
                )}
                {isOnDuty ? "End Shift" : "Start Shift"}
              </button>
            </div>
          </div>

          {/* RIGHT: Vehicle & Stats */}
          <div className="lg:col-span-2 space-y-6">
            {/* Vehicle Assignment */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-500" /> Current Vehicle
              </h3>

              <div className="flex items-center gap-6 p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                <div className="p-4 bg-zinc-900 rounded-lg">
                  <Shield className="w-8 h-8 text-blue-500" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-bold text-white">
                        Patrol Unit P-104
                      </h4>
                      <p className="text-sm text-zinc-500">
                        2023 Ford Interceptor
                      </p>
                    </div>
                    <span className="bg-emerald-500/10 text-emerald-500 text-xs font-bold px-2 py-1 rounded">
                      CHECKED IN
                    </span>
                  </div>
                  <div className="flex gap-4 mt-3 text-xs text-zinc-400">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />{" "}
                      Fuel: 92%
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />{" "}
                      Equipment Checked
                    </span>
                    <span className="flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 text-orange-500" />{" "}
                      Service Due: 500km
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                <input
                  type="text"
                  placeholder="Enter Vehicle ID to switch..."
                  className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 text-sm text-white focus:outline-none focus:border-blue-500"
                />
                <button className="bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3 rounded-xl font-bold text-sm transition-colors">
                  Switch
                </button>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-500" /> Certifications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    name: "Advanced First Aid",
                    exp: "Expires: Dec 2025",
                    valid: true,
                  },
                  {
                    name: "Firearms Safety Lvl 3",
                    exp: "Expires: Jun 2026",
                    valid: true,
                  },
                  {
                    name: "Defensive Driving",
                    exp: "Expires: Oct 2024",
                    valid: true,
                  },
                  {
                    name: "Crisis Negotiation",
                    exp: "Expired: Jan 2023",
                    valid: false,
                  },
                ].map((cert, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-xl border flex justify-between items-center ${
                      cert.valid
                        ? "bg-zinc-950 border-zinc-800"
                        : "bg-red-500/5 border-red-500/20"
                    }`}
                  >
                    <div>
                      <p
                        className={`text-sm font-bold ${
                          cert.valid ? "text-white" : "text-red-400"
                        }`}
                      >
                        {cert.name}
                      </p>
                      <p className="text-xs text-zinc-500">{cert.exp}</p>
                    </div>
                    {cert.valid ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
