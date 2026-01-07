import React, { useState } from "react";
import Modal from "../../Shared/Modal";
import { Shield, Droplet, Zap, Activity, LifeBuoy } from "lucide-react";

export default function AddServiceModal({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    color: "Blue",
    icon: "Shield",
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
      title="Create Service Department"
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
            className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-sm font-bold shadow-lg"
          >
            Create Service
          </button>
        </>
      }
    >
      <form className="space-y-4">
        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase">
            Service Name
          </label>
          <input
            type="text"
            className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-4 text-white text-sm focus:border-violet-500 outline-none"
            placeholder="Ex: Coast Guard"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase">
            Description
          </label>
          <textarea
            rows="2"
            className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-4 text-white text-sm focus:border-violet-500 outline-none resize-none"
            placeholder="Brief description of the service"
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase">
              Map Color
            </label>
            <select
              className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-white text-sm focus:border-violet-500 outline-none"
              onChange={(e) =>
                setFormData({ ...formData, color: e.target.value })
              }
            >
              <option value="Blue">Blue (Police)</option>
              <option value="Red">Red (Fire)</option>
              <option value="Emerald">Emerald (Medical)</option>
              <option value="Orange">Orange (Rescue)</option>
              <option value="Purple">Purple (Special)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase">
              Icon Style
            </label>
            <select
              className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-white text-sm focus:border-violet-500 outline-none"
              onChange={(e) =>
                setFormData({ ...formData, icon: e.target.value })
              }
            >
              <option value="Shield">Shield</option>
              <option value="Droplet">Flame/Water</option>
              <option value="Activity">Cross/Medical</option>
              <option value="LifeBuoy">Life Buoy</option>
              <option value="Zap">Lightning</option>
            </select>
          </div>
        </div>
      </form>
    </Modal>
  );
}
