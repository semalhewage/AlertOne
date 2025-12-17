import React from "react";
// FIX: Using ../../ to go up two levels to 'src'
import Navbar from "../../components/HomePage/Navbar";
import HeroSection from "../../components/HomePage/HeroSection";
import SystemTicker from "../../components/HomePage/SystemTicker";
import ServiceGrid from "../../components/HomePage/ServiceGrid";
import StatsTicker from "../../components/HomePage/StatsTicker";
import RoleShowcase from "../../components/HomePage/RoleShowcase";
import AlertOneHome from "../../components/HomePage/AlertOneHome";
import FeaturesSection from "../../components/HomePage/FeaturesSection"; // Fixed name based on your image
import LiveOperations from "../../components/HomePage/LiveOperations"; // Fixed name based on your image
import Footer from "../../components/HomePage/Footer";

export default function LandingPage() {
  return (
    <div className="bg-slate-950 min-h-screen font-sans selection:bg-blue-500/30 text-slate-200">
      <Navbar />
      <main>
        <HeroSection />
        <SystemTicker />
        <ServiceGrid />
        <StatsTicker />
        <RoleShowcase />
        <AlertOneHome />
        <FeaturesSection />
        <LiveOperations />
      </main>
      <Footer />
    </div>
  );
}
