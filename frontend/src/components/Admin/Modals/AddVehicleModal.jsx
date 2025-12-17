import React, { useState } from "react";
import Modal from "../../Shared/Modal";
import { Truck, Hash, Zap } from "lucide-react";

export default function AddVehicleModal({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    id: "",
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
              onChange={(e) => setFormData({ ...formData, id: e.target.value })}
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
              <option>Patrol Car</option>
              <option>Ambulance</option>
              <option>Fire Engine</option>
              <option>Ladder Truck</option>
              <option>SUV Interceptor</option>
            </select>
          </div>
        </div>
      </form>
    </Modal>
  );
}
