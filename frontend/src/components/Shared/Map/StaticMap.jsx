import React from "react";
import { motion } from "framer-motion";
import { Navigation } from "lucide-react";
import MapPin from "./MapPin";

const StaticMap = ({ properties, selectedId, onSelect }) => {
  return (
    <div className="relative w-full h-full bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-inner group">
      <img
        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000"
        alt="Map View"
        className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-slate-500/10 pointer-events-none" />

      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur shadow-sm p-2 rounded-lg border border-slate-200">
        <Navigation className="text-slate-600" size={20} />
      </div>

      {properties.map((property) => (
        <MapPin
          key={property.id}
          data={property}
          isSelected={selectedId === property.id}
          onClick={onSelect}
          x={property.coordinates.x}
          y={property.coordinates.y}
        />
      ))}
    </div>
  );
};

export default StaticMap;
