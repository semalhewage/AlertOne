import React from "react";
// Go up 2 levels (../../) to reach 'src', then into 'components'
import Navbar from "../../components/HomePage/Navbar";
import AgencySidebar from "../../components/Agencies/AgencySidebar";
import MapVisualization from "../../components/Agencies/MapVisualization";

export default function LiveMapPage() {
  return (
    <div className="bg-slate-950 min-h-screen font-sans text-slate-200 overflow-hidden">
      <div className="fixed top-0 w-full z-50">
        <Navbar />
      </div>
      <main className="pt-[80px] flex h-screen">
        <AgencySidebar />
        <MapVisualization />
      </main>
    </div>
  );
}
