import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  Layers,
  Map as MapIcon,
  Shield,
  Flame,
  Activity,
  Siren,
  Loader2,
  RefreshCw,
  Anchor,
  MapPin,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";
import { api } from "../../../../utils/api";
import socketService from "../../../../utils/socket";


const createIncidentIcon = (type, priority) => {
  let colorClass = "bg-blue-500 shadow-blue-500/50";
  let iconHtml =
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>';

  const lowerType = (type || "").toLowerCase();
  if (lowerType.includes("fire")) {
    colorClass = "bg-red-500 shadow-red-500/50";
    iconHtml =
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.5-2.143 0-2.143.5 0 1 .5 1 1.5 0 1.5.5 2.5 1.5 3A2.5 2.5 0 0 0 15.5 14.5"/></svg>';
  } else if (lowerType.includes("medical")) {
    colorClass = "bg-emerald-500 shadow-emerald-500/50";
    iconHtml =
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>';
  } else if (lowerType.includes("police")) {
    colorClass = "bg-indigo-500 shadow-indigo-500/50";
  } else if (lowerType.includes("coast")) {
    colorClass = "bg-cyan-500 shadow-cyan-500/50";
  }

  const pulseClass = priority === "High" ? "animate-ping" : "";

  return L.divIcon({
    className: "custom-leaflet-icon",
    html: `
      <div class="relative flex items-center justify-center w-10 h-10">
        <span class="absolute inline-flex w-full h-full rounded-full opacity-40 ${pulseClass} ${colorClass}"></span>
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

const createResponderIcon = (department) => {
  let color = "text-blue-500";

  switch (department) {
    case "Police":
      color = "text-indigo-500";
      break;
    case "Fire":
      color = "text-red-500";
      break;
    case "Medical":
      color = "text-emerald-500";
      break;
    case "Coast Guard":
      color = "text-cyan-500";
      break;
  }

  return L.divIcon({
    className: "custom-station-icon",
    html: `
      <div class="flex items-center justify-center w-10 h-10 bg-zinc-900/90 rounded-full border-2 border-white shadow-xl">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="${color}">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
        </svg>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });
};

export default function DispatcherLiveMap() {
  const { id } = useParams();
  const [incidents, setIncidents] = useState([]);
  const [responders, setResponders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilters, setActiveFilters] = useState({
    Fire: true,
    Police: true,
    Medical: true,
    "Coast Guard": true,
    incidents: true,
    responders: true,
  });

  useEffect(() => {
    fetchMapData();

    const socket = socketService.connect(id);

    socket.on("incident-created", handleIncidentUpdate);
    socket.on("incident-updated", handleIncidentUpdate);
    socket.on("incident-deleted", handleIncidentDeleted);
    socket.on("responder-updated", handleResponderUpdate);

    const interval = setInterval(fetchMapData, 30000);

    return () => {
      socket.off("incident-created", handleIncidentUpdate);
      socket.off("incident-updated", handleIncidentUpdate);
      socket.off("incident-deleted", handleIncidentDeleted);
      socket.off("responder-updated", handleResponderUpdate);
      clearInterval(interval);
    };
  }, [id]);

  const fetchMapData = async () => {
    try {
      const [incidentsData, respondersData] = await Promise.all([
        api.incidents.getAll(),
        api.responders.getAll(),
      ]);

      const incidentsWithLocation = incidentsData.filter(
        (inc) =>
          (inc.location &&
            inc.location.coordinates &&
            inc.location.coordinates.lat &&
            inc.location.coordinates.lng) ||
          (inc.location && inc.location.latitude && inc.location.longitude)
      );

      setIncidents(incidentsWithLocation);
      setResponders(respondersData);
    } catch (error) {
      console.error("Failed to fetch map data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleIncidentUpdate = (incident) => {
    const hasCoordinates =
      (incident.location?.coordinates?.lat &&
        incident.location?.coordinates?.lng) ||
      (incident.location?.latitude && incident.location?.longitude);

    if (hasCoordinates) {
      setIncidents((prev) => {
        const index = prev.findIndex((i) => i._id === incident._id);
        if (index >= 0) {
          const updated = [...prev];
          updated[index] = incident;
          return updated;
        }
        return [...prev, incident];
      });
    }
  };

  const handleIncidentDeleted = (incidentId) => {
    setIncidents((prev) => prev.filter((i) => i._id !== incidentId));
  };

  const handleResponderUpdate = (responder) => {
    setResponders((prev) => {
      const index = prev.findIndex((r) => r._id === responder._id);
      if (index >= 0) {
        const updated = [...prev];
        updated[index] = responder;
        return updated;
      }
      return [...prev, responder];
    });
  };

  const toggleFilter = (type) => {
    setActiveFilters((prev) => ({ ...prev, [type]: !prev[type] }));
  };

  const getIncidentType = (type) => {
    const lowerType = (type || "").toLowerCase();
    if (lowerType.includes("fire")) return "Fire";
    if (lowerType.includes("medical")) return "Medical";
    if (lowerType.includes("police")) return "Police";
    if (lowerType.includes("coast")) return "Coast Guard";
    return "Other";
  };

  const filteredIncidents = incidents.filter((inc) => {
    const incType = getIncidentType(inc.type);
    return activeFilters.incidents && activeFilters[incType];
  });

  const filteredResponders = responders.filter((resp) => {
    return (
      activeFilters.responders &&
      activeFilters[resp.department] &&
      resp.stationLocation &&
      resp.stationLocation.latitude &&
      resp.stationLocation.longitude
    );
  });

  const mapCenter =
    incidents.length > 0 && incidents[0].location
      ? [
          incidents[0].location.coordinates?.lat ||
            incidents[0].location.latitude,
          incidents[0].location.coordinates?.lng ||
            incidents[0].location.longitude,
        ]
      : [6.9271, 79.8612];

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen bg-zinc-950">
        <DispatcherSidebar />
        <div className="flex-1 ml-64 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-4" />
            <p className="text-zinc-500">Loading live map...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen bg-zinc-950 overflow-hidden">
      <DispatcherSidebar />

      <div className="flex-1 relative ml-64">
        <div className="absolute top-6 left-6 z-[1000] flex flex-col gap-3">
          <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-700 p-4 rounded-xl shadow-2xl w-64">
            <h1 className="text-white font-bold flex items-center gap-2">
              <MapIcon className="w-5 h-5 text-blue-500" /> Live Operations
            </h1>
            <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              WebSocket Connected
            </p>
            <div className="mt-2 text-xs text-zinc-500">
              {filteredIncidents.length} Incidents • {filteredResponders.length}{" "}
              Stations
            </div>
          </div>

          <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-700 p-2 rounded-xl shadow-2xl w-64">
            <div className="text-xs font-bold text-zinc-500 uppercase px-2 mb-2 flex items-center gap-2">
              <Layers className="w-3 h-3" /> Layers
            </div>
            <div className="space-y-1">
              {[
                {
                  id: "incidents",
                  label: "Incidents",
                  icon: Siren,
                  color: "text-red-400",
                },
                {
                  id: "responders",
                  label: "Stations",
                  icon: MapPin,
                  color: "text-blue-400",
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
                    {layer.label}
                  </div>
                  {activeFilters[layer.id] && (
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </button>
              ))}

              <div className="border-t border-zinc-800 my-2" />

              {[
                { id: "Police", icon: Shield, color: "text-indigo-400" },
                { id: "Fire", icon: Flame, color: "text-red-400" },
                { id: "Medical", icon: Activity, color: "text-emerald-400" },
                { id: "Coast Guard", icon: Anchor, color: "text-cyan-400" },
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
                    {layer.id}
                  </div>
                  {activeFilters[layer.id] && (
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={fetchMapData}
            className="bg-zinc-900/90 backdrop-blur-md border border-zinc-700 p-3 rounded-xl shadow-2xl w-64 flex items-center justify-center gap-2 text-white hover:bg-zinc-800 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm font-medium">Refresh Map</span>
          </button>
        </div>

        <MapContainer
          center={mapCenter}
          zoom={12}
          style={{ height: "100%", width: "100%", background: "#09090b" }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />

          <ZoomControl position="bottomright" />

          {filteredIncidents.map((inc) => {
            const lat =
              inc.location?.coordinates?.lat || inc.location?.latitude;
            const lng =
              inc.location?.coordinates?.lng || inc.location?.longitude;

            if (!lat || !lng) return null;

            return (
              <Marker
                key={inc._id}
                position={[lat, lng]}
                icon={createIncidentIcon(inc.type, inc.priority)}
              >
                <Popup className="custom-popup">
                  <div className="p-1 min-w-[200px]">
                    <div className="flex justify-between items-start mb-2">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded text-white ${
                          getIncidentType(inc.type) === "Fire"
                            ? "bg-red-500"
                            : getIncidentType(inc.type) === "Medical"
                            ? "bg-emerald-500"
                            : "bg-blue-500"
                        }`}
                      >
                        {inc.type}
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          inc.priority === "High"
                            ? "text-red-500"
                            : "text-yellow-500"
                        }`}
                      >
                        {inc.priority}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm mb-1">
                      {inc.location.address || "Location"}
                    </h3>
                    <p className="text-xs text-zinc-500 mb-1">
                      Status: {inc.status}
                    </p>
                    <p className="text-xs text-zinc-600 mb-3">
                      {inc.description?.substring(0, 60)}...
                    </p>
                    <Link
                      to={`/app/${id}/dispatcher/incidents/${inc._id}`}
                      className="block w-full text-center bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold py-2 rounded transition-colors"
                    >
                      Manage Incident
                    </Link>
                  </div>
                </Popup>
              </Marker>
            );
          })}

          {filteredResponders.map((resp) => (
            <Marker
              key={resp._id}
              position={[
                resp.stationLocation.latitude,
                resp.stationLocation.longitude,
              ]}
              icon={createResponderIcon(resp.department)}
            >
              <Popup>
                <div className="p-1">
                  <div
                    className={`inline-block px-2 py-1 rounded text-xs font-bold mb-2 ${
                      resp.department === "Fire"
                        ? "bg-red-500/20 text-red-400"
                        : resp.department === "Police"
                        ? "bg-indigo-500/20 text-indigo-400"
                        : resp.department === "Medical"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-cyan-500/20 text-cyan-400"
                    }`}
                  >
                    {resp.department}
                  </div>
                  <h4 className="font-bold text-sm">
                    {resp.stationLocation.name}
                  </h4>
                  <p className="text-xs text-zinc-500 mb-1">
                    {resp.stationLocation.address}
                  </p>
                  <p className="text-xs text-zinc-600">
                    {resp.name} - {resp.role}
                  </p>
                  <div className="flex items-center gap-1 mt-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        resp.status === "Available" || resp.status === "On Duty"
                          ? "bg-emerald-500"
                          : resp.status === "En Route"
                          ? "bg-blue-500"
                          : "bg-orange-500"
                      }`}
                    />
                    <span className="text-xs">{resp.status}</span>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] z-[500]" />
      </div>
    </div>
  );
}
