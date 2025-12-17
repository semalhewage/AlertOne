import React, { useState, useEffect } from "react";
import Modal from "../../Shared/Modal";
import { Shield, Briefcase, Power } from "lucide-react";

export default function EditResponderModal({
  isOpen,
  onClose,
  responder,
  onSave,
}) {
  const [formData, setFormData] = useState({
    service: "",
    rank: "",
    status: "",
  });

  useEffect(() => {
    if (responder) {
      setFormData({
        service: responder.service,
        rank: responder.rank,
        status: responder.status,
      });
    }
  }, [responder]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  if (!responder) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Edit Unit: ${responder.name}`}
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
            Save Changes
          </button>
        </>
      }
    >
      <form className="space-y-4">
        {/* Status Toggle */}
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-white">Duty Status</p>
            <p className="text-xs text-zinc-500">
              Force unit Off-Duty or Available
            </p>
          </div>
          <select
            value={formData.status}
            onChange={(e) =>
              setFormData({ ...formData, status: e.target.value })
            }
            className="bg-zinc-900 border border-zinc-700 text-white text-xs font-bold py-1 px-2 rounded-lg outline-none"
          >
            <option value="On Duty">On Duty</option>
            <option value="Busy">Busy (Assigned)</option>
            <option value="Off Duty">Off Duty</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase">
              Service Dept
            </label>
            <div className="relative mt-1">
              <Shield className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
              <select
                value={formData.service}
                onChange={(e) =>
                  setFormData({ ...formData, service: e.target.value })
                }
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 pr-4 text-white text-sm focus:border-violet-500 outline-none appearance-none"
              >
                <option value="Police">Police</option>
                <option value="Fire">Fire</option>
                <option value="Medical">Medical</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase">
              Rank / Title
            </label>
            <div className="relative mt-1">
              <Briefcase className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={formData.rank}
                onChange={(e) =>
                  setFormData({ ...formData, rank: e.target.value })
                }
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 text-white text-sm focus:border-violet-500 outline-none"
              />
            </div>
          </div>
        </div>
      </form>
    </Modal>
  );
}
