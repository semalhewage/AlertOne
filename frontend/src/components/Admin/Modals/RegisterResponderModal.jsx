import React, { useState } from "react";
import Modal from "../../Shared/Modal";
import { User, Shield, Briefcase, Hash } from "lucide-react";

export default function RegisterResponderModal({
  isOpen,
  onClose,
  onRegister,
}) {
  const [formData, setFormData] = useState({
    name: "",
    service: "Police",
    rank: "Officer",
    badgeNumber: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Register New Responder"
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
            Register Unit
          </button>
        </>
      }
    >
      <form className="space-y-4">
        {/* User Link */}
        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase">
            Link User Account
          </label>
          <div className="relative mt-1">
            <User className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 text-white text-sm focus:border-violet-500 outline-none"
              placeholder="Search User Name..."
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
          <p className="text-[10px] text-zinc-600 mt-1">
            Must be an existing user with role 'Responder'
          </p>
        </div>

        {/* Service & Rank */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase">
              Service Dept
            </label>
            <div className="relative mt-1">
              <Shield className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
              <select
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 pr-4 text-white text-sm focus:border-violet-500 outline-none appearance-none"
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
          </div>
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase">
              Rank / Title
            </label>
            <div className="relative mt-1">
              <Briefcase className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 text-white text-sm focus:border-violet-500 outline-none"
                placeholder="Ex: Sergeant"
                onChange={(e) =>
                  setFormData({ ...formData, rank: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        {/* Badge Number */}
        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase">
            Badge / Unit ID
          </label>
          <div className="relative mt-1">
            <Hash className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 text-white text-sm focus:border-violet-500 outline-none"
              placeholder="Ex: 4922"
              onChange={(e) =>
                setFormData({ ...formData, badgeNumber: e.target.value })
              }
            />
          </div>
        </div>
      </form>
    </Modal>
  );
}
