import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { motion, AnimatePresence } from "framer-motion";
import {
  Filter,
  Layers,
  Map as MapIcon,
  Shield,
  Flame,
  Activity,
  Navigation,
  Siren,
  Maximize2,
  Crosshair,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";

// --- CUSTOM MARKER ICONS (HTML/CSS) ---
const createIncidentIcon = (type) => {
  let colorClass = "bg-blue-500 shadow-blue-500/50";
  let iconHtml =
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>';

  if (type === "Fire") {
    colorClass = "bg-red-500 shadow-red-500/50";
    iconHtml =
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-2.072-2.143-3.15-2.143-.5 0-1 .5-1 1A2.5 2.5 0 0 0 8.5 14.5z"/><path d="M15.5 14.5A2.5 2.5 0 0 0 18 12c0-1.38-.5-2-1-3-1.072-2.143-2.072-2.143-3.15-2.143-.5 0-1 .5-1 1A2.5 2.5 0 0 0 15.5 14.5z"/><path d="M12 14.5A2.5 2.5 0 0 0 14.5 12c0-1.38-.5-2-1-3-1.072-2.143-2.072-2.143-3.15-2.143-.5 0-1 .5-1 1A2.5 2.5 0 0 0 12 14.5z"/></svg>';
  } else if (type === "Medical") {
    colorClass = "bg-emerald-500 shadow-emerald-500/50";
    iconHtml =
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>';
  }

  return L.divIcon({
    className: "custom-leaflet-icon",
    html: `
      <div class="relative flex items-center justify-center w-10 h-10">
        <span class="absolute inline-flex w-full h-full rounded-full opacity-40 animate-ping ${colorClass}"></span>
        <div class="relative flex items-center justify-center w-8 h-8 text-white rounded-full shadow-lg border-2 border-white/20 ${colorClass}">
          ${iconHtml}
        </div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
  });
};

const createVehicleIcon = (service, rotation = 0) => {
  let color =
    service === "Fire"
      ? "text-red-500"
      : service === "Medical"
      ? "text-emerald-500"
      : "text-blue-500";

  return L.divIcon({
    className: "custom-vehicle-icon",
    html: `
      <div class="flex items-center justify-center w-8 h-8 bg-zinc-900/90 rounded-md border border-zinc-700 shadow-xl" style="transform: rotate(${rotation}deg)">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="${color}">
          <path d="M3 3h18v18H3z" fill="none"/> 
          <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
        </svg>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

// --- SRI LANKA MOCK DATA ---
const INITIAL_INCIDENTS = [
  {
    id: "INC-302",
    type: "Fire",
    lat: 6.9344,
    lng: 79.8428,
    location: "Colombo Fort",
    priority: "Critical",
    status: "On Scene",
  },
  {
    id: "INC-301",
    type: "Medical",
    lat: 6.8301,
    lng: 79.8659,
    location: "Mount Lavinia",
    priority: "High",
    status: "En Route",
  },
  {
    id: "INC-300",
    type: "Police",
    lat: 6.8649,
    lng: 79.8997,
    location: "Nugegoda",
    priority: "Medium",
    status: "Received",
  },
];

const INITIAL_VEHICLES = [
  {
    id: "F-10",
    type: "Engine",
    service: "Fire",
    lat: 6.935,
    lng: 79.845,
    status: "Available",
    heading: 45,
  },
  {
    id: "A-42",
    type: "Ambulance",
    service: "Medical",
    lat: 6.835,
    lng: 79.866,
    status: "Busy",
    heading: 180,
  },
  {
    id: "P-44",
    type: "Patrol",
    service: "Police",
    lat: 6.866,
    lng: 79.9,
    status: "Available",
    heading: 90,
  },
];

export default function DispatcherLiveMap() {
  const [incidents] = useState(INITIAL_INCIDENTS);
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [activeFilters, setActiveFilters] = useState({
    Fire: true,
    Police: true,
    Medical: true,
  });

  // SIMULATION: Move vehicles slightly every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicles((prev) =>
        prev.map((v) => ({
          ...v,
          lat: v.lat + (Math.random() - 0.5) * 0.0005, // Reduced movement for closer zoom
          lng: v.lng + (Math.random() - 0.5) * 0.0005,
          heading: Math.floor(Math.random() * 360),
        }))
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const toggleFilter = (type) => {
    setActiveFilters((prev) => ({ ...prev, [type]: !prev[type] }));
  };

  return (
    <div className="flex h-screen w-screen bg-zinc-950 overflow-hidden">
      <DispatcherSidebar />

      {/* Map Area */}
      <div className="flex-1 relative ml-64">
        {/* Floating Controls */}
        <div className="absolute top-6 left-6 z-[1000] flex flex-col gap-3">
          {/* Header Card */}
          <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-700 p-4 rounded-xl shadow-2xl w-64">
            <h1 className="text-white font-bold flex items-center gap-2">
              <MapIcon className="w-5 h-5 text-blue-500" /> Live Operations
            </h1>
            <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Real-time WebSocket Connected
            </p>
          </div>

          {/* Filters */}
          <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-700 p-2 rounded-xl shadow-2xl w-64">
            <div className="text-xs font-bold text-zinc-500 uppercase px-2 mb-2 flex items-center gap-2">
              <Layers className="w-3 h-3" /> Layers
            </div>
            <div className="space-y-1">
              {[
                {
                  id: "Police",
                  icon: Shield,
                  color: "text-blue-400",
                  bg: "bg-blue-500/10",
                },
                {
                  id: "Fire",
                  icon: Flame,
                  color: "text-red-400",
                  bg: "bg-red-500/10",
                },
                {
                  id: "Medical",
                  icon: Activity,
                  color: "text-emerald-400",
                  bg: "bg-emerald-500/10",
                },
              ].map((layer) => (
                <button
                  key={layer.id}
                  onClick={() => toggleFilter(layer.id)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg text-sm font-medium transition-all ${
                    activeFilters[layer.id]
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-500 hover:bg-zinc-800/50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <layer.icon
                      className={`w-4 h-4 ${
                        activeFilters[layer.id] ? layer.color : "text-zinc-600"
                      }`}
                    />
                    {layer.id} Units
                  </div>
                  {activeFilters[layer.id] && (
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* The Map: Centered on Colombo, Sri Lanka */}
        <MapContainer
          center={[6.9271, 79.8612]}
          zoom={12}
          style={{ height: "100%", width: "100%", background: "#09090b" }}
          zoomControl={false}
        >
          {/* Dark Mode Tiles */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />

          <ZoomControl position="bottomright" />

          {/* Render Incidents */}
          {incidents
            .filter((inc) => activeFilters[inc.type])
            .map((inc) => (
              <Marker
                key={inc.id}
                position={[inc.lat, inc.lng]}
                icon={createIncidentIcon(inc.type)}
              >
                <Popup className="custom-popup">
                  <div className="p-1 min-w-[200px]">
                    <div className="flex justify-between items-start mb-2">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded text-white ${
                          inc.type === "Fire"
                            ? "bg-red-500"
                            : inc.type === "Medical"
                            ? "bg-emerald-500"
                            : "bg-blue-500"
                        }`}
                      >
                        {inc.type}
                      </span>
                      <span className="text-xs font-bold text-red-500">
                        {inc.priority}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm mb-1">{inc.location}</h3>
                    <p className="text-xs text-zinc-500 mb-3">
                      Status: {inc.status}
                    </p>
                    <Link
                      to={`/dispatcher/incident/${inc.id}`}
                      className="block w-full text-center bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold py-2 rounded transition-colors"
                    >
                      Manage Incident
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}

          {/* Render Vehicles */}
          {vehicles
            .filter((v) => activeFilters[v.service])
            .map((v) => (
              <Marker
                key={v.id}
                position={[v.lat, v.lng]}
                icon={createVehicleIcon(v.service, v.heading)}
              >
                <Popup>
                  <div className="p-1">
                    <h4 className="font-bold text-sm">{v.id}</h4>
                    <p className="text-xs text-zinc-500">
                      {v.type} • {v.service}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          v.status === "Available"
                            ? "bg-emerald-500"
                            : "bg-red-500"
                        }`}
                      />
                      <span className="text-xs">{v.status}</span>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
        </MapContainer>

        {/* Overlay Gradients */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] z-[500]" />
      </div>
    </div>
  );
}
