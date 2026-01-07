import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Siren,
  MapPin,
  Search,
  Plus,
  ChevronRight,
  Loader2,
  X,
  Save,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";
import { api } from "../../../../utils/api";


import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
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


function LocationMarker({ onLocationSelect }) {
  const [position, setPosition] = useState(null);
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onLocationSelect(e.latlng);
    },
  });

  return position === null ? null : <Marker position={position} />;
}

export default function IncidentsListPage() {
  const { id } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [incidents, setIncidents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchIncidents = async () => {
    try {
      setIsLoading(true);
      const data = await api.incidents.getAll();
      setIncidents(data);
    } catch (error) {
      console.error("Failed to fetch incidents:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  
  const [newIncident, setNewIncident] = useState({
    type: "Medical",
    priority: "Medium",
    address: "",
    coordinates: null,
    description: "",
    reporterName: "",
    reporterContact: "",
  });

  const handleCreate = async (e) => {
    e.preventDefault();

    if (!newIncident.coordinates) {
      alert("Please select a location on the map");
      return;
    }

    try {
      const payload = {
        type: newIncident.type,
        priority: newIncident.priority,
        description: newIncident.description,
        location: {
          address: newIncident.address,
          coordinates: {
            lat: newIncident.coordinates.lat,
            lng: newIncident.coordinates.lng,
          },
        },
        reportedBy: {
          name: newIncident.reporterName,
          contact: newIncident.reporterContact,
        },
      };

      await api.incidents.create(payload);
      await fetchIncidents();
      setIsModalOpen(false);
      setNewIncident({
        type: "Medical",
        priority: "Medium",
        address: "",
        coordinates: null,
        description: "",
        reporterName: "",
        reporterContact: "",
      });
    } catch (error) {
      console.error("Failed to create incident:", error);
      alert("Failed to create incident");
    }
  };

  
  const filteredIncidents = incidents.filter((inc) => {
    const searchLower = searchQuery.toLowerCase();
    const incidentId = inc._id || "";
    const type = inc.type || "";
    const location = inc.location?.address || inc.location || "";
    return (
      incidentId.toLowerCase().includes(searchLower) ||
      type.toLowerCase().includes(searchLower) ||
      location.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <DispatcherSidebar />
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Incident Log</h1>
            <p className="text-zinc-500">
              View and manage active emergency reports.
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" /> Create Incident
          </button>
        </header>

        {}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 mb-6 flex items-center gap-3">
          <Search className="w-5 h-5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search by ID, location, or type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-white w-full placeholder:text-zinc-600"
          />
        </div>

        {}
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
            </div>
          ) : filteredIncidents.length === 0 ? (
            <div className="text-center py-16 text-zinc-500">
              <Siren className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>No incidents found</p>
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-900/50 text-zinc-500 border-b border-zinc-800 uppercase text-xs font-bold tracking-wider">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Time</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {filteredIncidents.map((inc) => (
                  <tr
                    key={inc._id || inc.id}
                    className="hover:bg-zinc-900/50 transition-colors group"
                  >
                    <td className="p-4 font-mono text-zinc-300 font-bold">
                      {inc._id?.slice(-6).toUpperCase() || inc.id}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-1 rounded-lg text-xs font-bold ${
                          inc.priority === "Critical"
                            ? "bg-red-500/10 text-red-500 border border-red-500/20"
                            : inc.priority === "High"
                            ? "bg-orange-500/10 text-orange-500 border border-orange-500/20"
                            : "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                        }`}
                      >
                        {inc.type}
                      </span>
                    </td>
                    <td className="p-4 flex items-center gap-2 text-zinc-300">
                      <MapPin className="w-4 h-4 text-zinc-600" />{" "}
                      {inc.location?.address || inc.location || "N/A"}
                    </td>
                    <td className="p-4 text-zinc-500">
                      {inc.createdAt
                        ? new Date(inc.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : inc.time || "N/A"}
                    </td>
                    <td className="p-4">
                      <span
                        className={`font-bold ${
                          inc.status === "Resolved"
                            ? "text-emerald-500"
                            : "text-zinc-300"
                        }`}
                      >
                        {inc.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <Link
                        to={`/app/${id}/dispatcher/incidents/${
                          inc._id || inc.id
                        }`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-zinc-500 hover:text-white bg-zinc-900 hover:bg-zinc-800 px-3 py-1.5 rounded-lg transition-all"
                      >
                        Manage <ChevronRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      {}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Siren className="w-5 h-5 text-red-500" /> New Incident
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleCreate}
              className="p-6 space-y-4 overflow-y-auto"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-1.5">
                    Type
                  </label>
                  <select
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-blue-500 outline-none"
                    value={newIncident.type}
                    onChange={(e) =>
                      setNewIncident({ ...newIncident, type: e.target.value })
                    }
                  >
                    <option>Medical</option>
                    <option>Fire</option>
                    <option>Police</option>
                    <option>Traffic</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-1.5">
                    Priority
                  </label>
                  <select
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-blue-500 outline-none"
                    value={newIncident.priority}
                    onChange={(e) =>
                      setNewIncident({
                        ...newIncident,
                        priority: e.target.value,
                      })
                    }
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </div>
              </div>

              {}
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase mb-1.5">
                  Select Location
                </label>

                {}
                <div className="h-48 w-full rounded-xl overflow-hidden border border-zinc-700 mb-2 relative z-0">
                  <MapContainer
                    center={[6.9271, 79.8612]} 
                    zoom={13}
                    style={{ height: "100%", width: "100%" }}
                  >
                    {}
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                      url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    />
                    {}
                    <LocationMarker
                      onLocationSelect={(latlng) => {
                        setNewIncident({
                          ...newIncident,
                          coordinates: latlng,
                          address: `${latlng.lat.toFixed(
                            6
                          )}, ${latlng.lng.toFixed(6)}`,
                        });
                      }}
                    />
                  </MapContainer>
                </div>

                {}
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                  <input
                    required
                    type="text"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-3 text-sm text-white focus:border-blue-500 outline-none placeholder:text-zinc-600"
                    placeholder="Click map or type address..."
                    value={newIncident.address}
                    onChange={(e) =>
                      setNewIncident({
                        ...newIncident,
                        address: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-1.5">
                    Reporter Name
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-blue-500 outline-none placeholder:text-zinc-600"
                    placeholder="e.g. John Doe"
                    value={newIncident.reporterName}
                    onChange={(e) =>
                      setNewIncident({
                        ...newIncident,
                        reporterName: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-1.5">
                    Contact Number
                  </label>
                  <input
                    required
                    type="tel"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-blue-500 outline-none placeholder:text-zinc-600"
                    placeholder="e.g. 0771234567"
                    value={newIncident.reporterContact}
                    onChange={(e) =>
                      setNewIncident({
                        ...newIncident,
                        reporterContact: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase mb-1.5">
                  Description
                </label>
                <textarea
                  required
                  rows="3"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-blue-500 outline-none placeholder:text-zinc-600 resize-none"
                  placeholder="Briefly describe the situation..."
                  value={newIncident.description}
                  onChange={(e) =>
                    setNewIncident({
                      ...newIncident,
                      description: e.target.value,
                    })
                  }
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 rounded-xl text-sm font-bold text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" /> Create Incident
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
