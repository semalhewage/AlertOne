import React, { useState, useEffect } from "react";
import Modal from "../../Shared/Modal";

export default function EditServiceModal({ isOpen, onClose, service, onSave }) {
  const [formData, setFormData] = useState({ description: "", color: "" });

  useEffect(() => {
    if (service) {
      setFormData({ description: service.description, color: service.color });
    }
  }, [service]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  if (!service) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Configure: ${service.name}`}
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
            Save Config
          </button>
        </>
      }
    >
      <form className="space-y-4">
        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase">
            Public Description
          </label>
          <textarea
            rows="3"
            className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-4 text-white text-sm focus:border-violet-500 outline-none resize-none"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase">
            Theme Color
          </label>
          <div className="flex gap-3 mt-2">
            {["Blue", "Red", "Emerald", "Orange", "Purple"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFormData({ ...formData, color: c })}
                className={`w-8 h-8 rounded-full border-2 transition-all ${
                  formData.color === c
                    ? "border-white scale-110"
                    : "border-transparent opacity-50 hover:opacity-100"
                }`}
                style={{
                  backgroundColor:
                    c === "Emerald" ? "#10b981" : c.toLowerCase(),
                }}
              />
            ))}
          </div>
        </div>
      </form>
    </Modal>
  );
}
