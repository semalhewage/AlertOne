import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../../utils/api";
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
  Map as MapIcon,
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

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
    label: "Fire",
    icon: Flame,
    color: "red",
    desc: "Fire, Gas Leak, Explosion",
  },
  {
    id: "medical",
    label: "Medical",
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

function LocationMarker({ setFormData }) {
  const [position, setPosition] = useState(null);
  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      setFormData((prev) => ({
        ...prev,
        latitude: e.latlng.lat,
        longitude: e.latlng.lng,
        address: "Pinned Location (Map)",
      }));
      map.flyTo(e.latlng, map.getZoom());
    },
  });

  return position === null ? null : <Marker position={position} />;
}

function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 15);
    }
  }, [center, map]);
  return null;
}

export default function EmergencyReportPage() {
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showMap, setShowMap] = useState(false);
  const [createdIncident, setCreatedIncident] = useState(null);

  const [formData, setFormData] = useState({
    type: null,
    description: "",
    contact: "",
    address: "",
    latitude: null,
    longitude: null,
  });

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
        setShowMap(true);
      },
      () => {
        setError("Unable to retrieve location. Please pin manually.");
        setLocationLoading(false);
      },
      { enableHighAccuracy: true },
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const location = formData.address;
    const lat = formData.latitude;
    const lng = formData.longitude;
    const service = formData.type;
    const details = formData.description;
    const name = "Anonymous";
    const phone = formData.contact;

    if (!location || !lat || !lng) {
      setError("Please set a location on the map or use GPS");
      return;
    }

    if (!details || !details.trim()) {
      setError("Please provide a description of the emergency");
      return;
    }

    if (!phone || !phone.trim()) {
      setError("Please provide a contact number");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      const typeMap = {
        police: "Police",
        fire: "Fire",
        medical: "Medical",
        coast: "Coast Guard",
      };

      const incidentType = typeMap[service] || "Medical";

      const incidentData = {
        type: incidentType,
        description: details.trim(),
        priority: "High",
        location: {
          address: location.trim(),
          coordinates: {
            lat: lat,
            lng: lng,
          },
        },
        reportedBy: {
          name: name,
          contact: phone.trim(),
        },
      };

      const response = await api.incidents.report(incidentData);
      setCreatedIncident(response);
      setShowSuccess(true);
    } catch (error) {
      console.error("Failed to submit emergency report:", error);
      setError("Failed to submit report. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 p-8 rounded-2xl text-center">
          <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Help is on the way
          </h2>
          <p className="text-zinc-400 mb-6">
            Your emergency has been reported.
          </p>

          {createdIncident && (
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 mb-6">
              <p className="text-xs text-zinc-500 uppercase tracking-wider font-bold mb-1">
                Your Tracking ID
              </p>
              <p className="text-xl font-mono font-bold text-white select-all">
                {createdIncident.trackingId || createdIncident._id}
              </p>
              <p className="text-xs text-zinc-600 mt-2">
                Save this ID to check status later
              </p>
            </div>
          )}

          <button
            onClick={() => {
              const id = createdIncident?.trackingId || createdIncident?._id;
              if (id) navigate(`/reporttrack/${id}`);
              else navigate("/");
            }}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition-colors mb-3"
          >
            Track Status Now
          </button>

          <button
            onClick={() => navigate("/")}
            className="text-zinc-500 text-sm hover:text-white transition-colors"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 pb-20">
      {}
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
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {}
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

          {}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="bg-zinc-800 w-6 h-6 rounded-full flex items-center justify-center text-xs">
                2
              </span>
              Location
            </h2>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-2">
              {}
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

              {}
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

            {}
            {showMap && (
              <div
                className="mt-4 rounded-xl overflow-hidden border border-zinc-700 relative z-0"
                style={{ height: "300px" }}
              >
                <MapContainer
                  center={
                    formData.latitude
                      ? [formData.latitude, formData.longitude]
                      : [6.9271, 79.8612]
                  }
                  zoom={13}
                  style={{ height: "100%", width: "100%" }}
                >
                  {}
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                  />

                  {}
                  {formData.latitude && (
                    <ChangeView
                      center={[formData.latitude, formData.longitude]}
                    />
                  )}

                  {}
                  <LocationMarker setFormData={setFormData} />
                </MapContainer>

                {}
                <div className="absolute bottom-2 left-0 right-0 text-center pointer-events-none z-[400]">
                  <span className="bg-black/50 backdrop-blur-sm text-white text-[10px] px-3 py-1 rounded-full border border-white/10">
                    Tap anywhere to pin location
                  </span>
                </div>
              </div>
            )}

            {}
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

          {}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="bg-zinc-800 w-6 h-6 rounded-full flex items-center justify-center text-xs">
                3
              </span>
              Contact Number
            </h2>
            <div className="relative">
              <Phone className="absolute left-4 top-3.5 w-5 h-5 text-zinc-500" />
              <input
                type="tel"
                value={formData.contact}
                onChange={(e) =>
                  setFormData({ ...formData, contact: e.target.value })
                }
                placeholder="Enter your phone number (required)"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-12 pr-4 py-3 text-white focus:border-blue-500 outline-none placeholder:text-zinc-600"
                required
              />
            </div>
          </section>

          {}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="bg-zinc-800 w-6 h-6 rounded-full flex items-center justify-center text-xs">
                4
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
              required
            />
          </section>

          {}
          <div className="pt-4 pb-12">
            <button
              type="submit"
              disabled={
                isSubmitting ||
                !formData.type ||
                !formData.address ||
                !formData.contact ||
                !formData.description
              }
              className="w-full bg-red-600 hover:bg-red-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-red-900/20 transition-all flex items-center justify-center gap-3"
            >
              {isSubmitting ? (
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
