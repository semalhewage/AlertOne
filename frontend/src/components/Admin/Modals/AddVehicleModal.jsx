import React, { useState } from "react";
import Modal from "../../Shared/Modal";
import { Truck, Hash, Zap } from "lucide-react";

export default function AddVehicleModal({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    vehicleId: "",
    type: "Patrol Car",
    service: "Police",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Register New Vehicle"
      footer={
        <>
          <button
            onClick={onClose}
            className="px-4 py-2 text-zinc-400 hover:text-white text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-violet-900/20"
          >
            Add to Fleet
          </button>
        </>
      }
    >
      <form className="space-y-4">
        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase">
            Vehicle Identifier (Plate/ID)
          </label>
          <div className="relative mt-1">
            <Hash className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 text-white text-sm focus:border-violet-500 outline-none"
              placeholder="Ex: P-204"
              onChange={(e) =>
                setFormData({ ...formData, vehicleId: e.target.value })
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase">
              Service Branch
            </label>
            <select
              className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-white text-sm focus:border-violet-500 outline-none"
              onChange={(e) =>
                setFormData({ ...formData, service: e.target.value })
              }
            >
              <option value="Police">Police</option>
              <option value="Fire">Fire</option>
              <option value="Medical">Medical</option>
              <option value="Coast Guard">Coast Guard</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase">
              Vehicle Type
            </label>
            <select
              className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-white text-sm focus:border-violet-500 outline-none"
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
            >
              <optgroup label="Police">
                <option>Patrol Car</option>
                <option>Police SUV</option>
                <option>Police Motorcycle</option>
                <option>Police Van</option>
                <option>Police Jeep</option>
              </optgroup>
              <optgroup label="Fire">
                <option>Fire Engine</option>
                <option>Ladder Truck</option>
                <option>Water Tanker</option>
                <option>Rescue Truck</option>
                <option>Foam Tender</option>
              </optgroup>
              <optgroup label="Medical">
                <option>Ambulance</option>
                <option>ICU Ambulance</option>
                <option>First Response Vehicle</option>
                <option>Medical Van</option>
              </optgroup>
              <optgroup label="Coast Guard">
                <option>Patrol Boat</option>
                <option>Rescue Boat</option>
                <option>High-Speed Interceptor</option>
                <option>Diving Support Vessel</option>
                <option>Coastal Response Vehicle</option>
              </optgroup>
            </select>
          </div>
        </div>
      </form>
    </Modal>
  );
}
