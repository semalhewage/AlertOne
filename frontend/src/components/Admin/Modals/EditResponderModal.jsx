import React, { useState, useEffect } from 'react';
import { X, MapPin } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

function LocationPicker({ setLocation }) {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      const newPos = e.latlng;
      setPosition(newPos);
      setLocation({
        latitude: newPos.lat,
        longitude: newPos.lng,
      });
    },
  });

  return position ? <Marker position={position} /> : null;
}

export default function EditResponderModal({ isOpen, onClose, responder, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    department: 'Police',
    contact: '',
    status: 'Off Duty',
    stationLocation: {
      name: '',
      address: '',
      latitude: 6.9271,
      longitude: 79.8612,
    },
  });
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    if (responder) {
      setFormData({
        name: responder.name || '',
        role: responder.role || '',
        department: responder.department || 'Police',
        contact: responder.contact || '',
        status: responder.status || 'Off Duty',
        stationLocation: responder.stationLocation || {
          name: '',
          address: '',
          latitude: 6.9271,
          longitude: 79.8612,
        },
      });
    }
  }, [responder]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLocationChange = (e) => {
    setFormData({
      ...formData,
      stationLocation: {
        ...formData.stationLocation,
        [e.target.name]: e.target.value,
      },
    });
  };

  const setMapLocation = (coords) => {
    setFormData({
      ...formData,
      stationLocation: {
        ...formData.stationLocation,
        latitude: coords.latitude,
        longitude: coords.longitude,
      },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen || !responder) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-zinc-900 rounded-2xl border border-zinc-800 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-zinc-900 border-b border-zinc-800 p-6 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Edit Responder</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-zinc-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Role/Rank
              </label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Department
              </label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500"
              >
                <option value="Police">Police</option>
                <option value="Fire">Fire</option>
                <option value="Medical">Medical</option>
                <option value="Coast Guard">Coast Guard</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500"
              >
                <option value="Available">Available</option>
                <option value="On Duty">On Duty</option>
                <option value="On Scene">On Scene</option>
                <option value="Deployed">Deployed</option>
                <option value="Off Duty">Off Duty</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">
              Contact
            </label>
            <input
              type="tel"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500"
            />
          </div>

          {}
          <div className="border-t border-zinc-800 pt-4 mt-4">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-violet-500" />
              Station Location
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Station Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.stationLocation?.name || ''}
                  onChange={handleLocationChange}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.stationLocation?.address || ''}
                  onChange={handleLocationChange}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Latitude
                </label>
                <input
                  type="number"
                  step="any"
                  name="latitude"
                  value={formData.stationLocation?.latitude || 6.9271}
                  onChange={handleLocationChange}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Longitude
                </label>
                <input
                  type="number"
                  step="any"
                  name="longitude"
                  value={formData.stationLocation?.longitude || 79.8612}
                  onChange={handleLocationChange}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowMap(!showMap)}
              className="mt-4 w-full bg-zinc-800 hover:bg-zinc-700 text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4" />
              {showMap ? 'Hide' : 'Show'} Map Picker
            </button>

            {showMap && (
              <div className="mt-4 h-64 rounded-lg overflow-hidden border border-zinc-700">
                <MapContainer
                  center={[
                    formData.stationLocation?.latitude || 6.9271,
                    formData.stationLocation?.longitude || 79.8612,
                  ]}
                  zoom={13}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  />
                  <LocationPicker setLocation={setMapLocation} />
                  <Marker
                    position={[
                      formData.stationLocation?.latitude || 6.9271,
                      formData.stationLocation?.longitude || 79.8612,
                    ]}
                  />
                </MapContainer>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4 border-t border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-2 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-violet-600 hover:bg-violet-500 text-white py-2 rounded-lg transition-colors font-bold"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
