import React from "react";
import { motion } from "framer-motion";
import { Siren, Flame, Stethoscope, Anchor } from "lucide-react";

const ServiceGrid = () => {
  const services = [
    {
      title: "Police",
      icon: Siren,
      color: "text-blue-500",
      bg: "bg-blue-950",
      border: "border-blue-900",
      desc: "Law enforcement and public safety.",
    },
    {
      title: "Fire & Rescue",
      icon: Flame,
      color: "text-orange-500",
      bg: "bg-orange-950",
      border: "border-orange-900",
      desc: "Fire suppression and hazard control.",
    },
    {
      title: "Ambulance",
      icon: Stethoscope,
      color: "text-green-500",
      bg: "bg-green-950",
      border: "border-green-900",
      desc: "Emergency medical and trauma care.",
    },
    {
      title: "Coast Guard",
      icon: Anchor,
      color: "text-cyan-500",
      bg: "bg-cyan-950",
      border: "border-cyan-900",
      desc: "Maritime rescue and coastal security.",
    },
  ];

  return (
    <div className="bg-slate-950 py-24 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            Unified Emergency Services
          </h2>
          <p className="text-slate-400">
            Integrated response protocols for all major departments.
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className={`p-6 rounded-2xl ${s.bg} border ${s.border} bg-opacity-30 backdrop-blur-sm cursor-pointer hover:bg-opacity-50 transition-all`}
            >
              <s.icon className={`w-10 h-10 ${s.color} mb-4`} />
              <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceGrid;
