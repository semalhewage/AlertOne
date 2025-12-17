import React from "react";
// Go up 2 levels (../../) to reach 'src'
import Navbar from "../../components/HomePage/Navbar";
import Footer from "../../components/HomePage/Footer";
import StatsOverview from "../../components/Operations/StatsOverview";
import ActiveIncidents from "../../components/Operations/ActiveIncidents";
import ServiceStatus from "../../components/Operations/ServiceStatus";

export default function OperationsPage() {
  return (
    <div className="bg-slate-950 min-h-screen font-sans text-slate-200">
      <Navbar />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              Operations Center
            </h1>
            <p className="text-slate-400">
              Real-time system performance and incident monitoring.
            </p>
          </div>

          <StatsOverview />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ActiveIncidents />
            <ServiceStatus />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
