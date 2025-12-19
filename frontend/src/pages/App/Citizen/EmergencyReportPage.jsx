import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  ShieldAlert,
  Ambulance,
  LifeBuoy,
  MapPin,
  Crosshair,
  Phone,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Navigation,
  Map as MapIcon, // Renamed to avoid conflict
} from "lucide-react";

// --- LEAFLET MAP IMPORTS ---
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default Leaflet marker icons in React
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// --- EMERGENCY TYPES ---
const EMERGENCY_TYPES = [
  {
    id: "police",
    label: "Police",
    icon: ShieldAlert,
    color: "blue",
    desc: "Crime, Violence, Theft",
  },
  {
    id: "fire",
    label: "Fire Dept",
    icon: Flame,
    color: "red",
    desc: "Fire, Gas Leak, Explosion",
  },
  {
    id: "medical",
    label: "Ambulance",
    icon: Ambulance,
    color: "emerald",
    desc: "Injury, Cardiac, Trauma",
  },
  {
    id: "coast",
    label: "Coast Guard",
    icon: LifeBuoy,
    color: "orange",
    desc: "Drowning, Boat Issue",
  },
];

// --- HELPER 1: Handle Map Clicks ---
function LocationMarker({ setFormData }) {
  const [position, setPosition] = useState(null);
  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      setFormData((prev) => ({
        ...prev,
        latitude: e.latlng.lat,
        longitude: e.latlng.lng,
        address: "Pinned Location (Map)", // Update label
      }));
      map.flyTo(e.latlng, map.getZoom());
    },
  });

  return position === null ? null : <Marker position={position} />;
}

// --- HELPER 2: Update Map View when GPS is used ---
function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 15); // Zoom level 15
    }
  }, [center, map]);
  return null;
}

export default function EmergencyReportPage() {
  const [step, setStep] = useState("form");
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showMap, setShowMap] = useState(false); // Toggle map visibility

  const [formData, setFormData] = useState({
    type: null,
    description: "",
    contact: "",
    address: "",
    latitude: null,
    longitude: null,
  });

  // 1. Handle Geolocation (GPS)
  const handleGetLocation = () => {
    setLocationLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          address: "Detected Current Location (GPS)",
        }));
        setLocationLoading(false);
        setShowMap(true); // Auto open map to show user where they are
      },
      (err) => {
        setError("Unable to retrieve location. Please pin manually.");
        setLocationLoading(false);
      },
      { enableHighAccuracy: true }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.type) {
      setError("Please select an emergency type.");
      return;
    }
    if (!formData.latitude && !formData.address) {
      setError("Location is required.");
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setStep("success");
    } catch (err) {
      setError("Failed to submit report.");
    } finally {
      setLoading(false);
    }
  };

  if (step === "success") {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-zinc-900 border border-zinc-800 p-8 rounded-2xl text-center"
        >
          <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Help is on the way
          </h2>
          <p className="text-zinc-400 mb-6">
            Your emergency has been reported.
          </p>
          <button className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-semibold transition-colors">
            Track Status
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 pb-20">
      {/* Header */}
      <header className="bg-zinc-900/50 backdrop-blur-md border-b border-zinc-800 sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-red-500" />
            <h1 className="text-lg font-bold text-white">Report Emergency</h1>
          </div>
          <a
            href="tel:119"
            className="bg-red-600/10 text-red-500 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-red-600 hover:text-white transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call 119
          </a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-10">
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-start gap-3"
              >
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <p className="text-sm">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 1. Emergency Type */}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="bg-zinc-800 w-6 h-6 rounded-full flex items-center justify-center text-xs">
                1
              </span>
              Select Emergency Type
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {EMERGENCY_TYPES.map((type) => (
                <div
                  key={type.id}
                  onClick={() => setFormData({ ...formData, type: type.id })}
                  className={`cursor-pointer relative overflow-hidden p-6 rounded-2xl border transition-all duration-200 group ${
                    formData.type === type.id
                      ? `bg-${type.color}-500/10 border-${type.color}-500 shadow-lg shadow-${type.color}-500/10`
                      : "bg-zinc-900 border-zinc-800 hover:border-zinc-700"
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl w-fit mb-4 transition-colors ${
                      formData.type === type.id
                        ? `bg-${type.color}-500 text-white`
                        : "bg-zinc-800 text-zinc-400 group-hover:text-white"
                    }`}
                  >
                    <type.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-lg mb-1 text-white">
                    {type.label}
                  </h3>
                  <p className="text-xs text-zinc-500">{type.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Location Input */}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="bg-zinc-800 w-6 h-6 rounded-full flex items-center justify-center text-xs">
                2
              </span>
              Location
            </h2>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-2">
              {/* Text Input */}
              <div className="relative">
                <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Enter address or select on map..."
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full bg-transparent text-white pl-12 pr-4 py-3 rounded-lg focus:outline-none placeholder:text-zinc-600"
                />
              </div>

              <div className="h-px bg-zinc-800 my-2" />

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleGetLocation}
                  disabled={locationLoading}
                  className="flex items-center justify-center gap-2 py-3 text-sm font-medium text-blue-400 hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  {locationLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Crosshair className="w-4 h-4" />
                  )}
                  Auto-Detect (GPS)
                </button>
                <button
                  type="button"
                  onClick={() => setShowMap(!showMap)}
                  className="flex items-center justify-center gap-2 py-3 text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <MapIcon className="w-4 h-4" />
                  {showMap ? "Hide Map" : "Select on Map"}
                </button>
              </div>
            </div>

            {/* MAP CONTAINER */}
            <AnimatePresence>
              {showMap && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "300px", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-4 rounded-xl overflow-hidden border border-zinc-700 relative z-0"
                >
                  <MapContainer
                    center={
                      formData.latitude
                        ? [formData.latitude, formData.longitude]
                        : [6.9271, 79.8612] // Default Colombo
                    }
                    zoom={13}
                    style={{ height: "100%", width: "100%" }}
                  >
                    {/* Dark Mode Map Tiles */}
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                      url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    />

                    {/* Updates map view when GPS changes */}
                    {formData.latitude && (
                      <ChangeView
                        center={[formData.latitude, formData.longitude]}
                      />
                    )}

                    {/* Handles User Clicks */}
                    <LocationMarker setFormData={setFormData} />
                  </MapContainer>

                  {/* Overlay instruction */}
                  <div className="absolute bottom-2 left-0 right-0 text-center pointer-events-none z-[400]">
                    <span className="bg-black/50 backdrop-blur-sm text-white text-[10px] px-3 py-1 rounded-full border border-white/10">
                      Tap anywhere to pin location
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Coordinates Display */}
            {formData.latitude && (
              <div className="mt-2 text-xs text-emerald-500 flex items-center gap-1">
                <Navigation className="w-3 h-3" />
                <span>
                  Locked: {formData.latitude.toFixed(6)},{" "}
                  {formData.longitude.toFixed(6)}
                </span>
              </div>
            )}
          </section>

          {/* 3. Details */}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="bg-zinc-800 w-6 h-6 rounded-full flex items-center justify-center text-xs">
                3
              </span>
              Details
            </h2>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Describe the situation briefly..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white focus:border-blue-500 outline-none placeholder:text-zinc-600 resize-none"
            />
          </section>

          {/* Submit */}
          <div className="pt-4 pb-12">
            <button
              type="submit"
              disabled={loading || !formData.type || !formData.address}
              className="w-full bg-red-600 hover:bg-red-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-red-900/20 transition-all flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Sending...
                </>
              ) : (
                "SUBMIT REQUEST"
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
