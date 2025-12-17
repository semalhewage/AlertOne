import React, { useState } from "react";
import Modal from "../../Shared/Modal";
import { User, Mail, Shield, Lock } from "lucide-react";

export default function CreateUserModal({ isOpen, onClose, onCreate }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Responder",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New User"
      footer={
        <>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors text-sm font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold shadow-lg shadow-violet-900/20"
          >
            Create Account
          </button>
        </>
      }
    >
      <form className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-violet-500"
              placeholder="Ex: John Doe"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
            <input
              type="email"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-violet-500"
              placeholder="john@alertone.gov"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">
            System Role
          </label>
          <div className="relative">
            <Shield className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
            <select
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-violet-500 appearance-none"
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
            >
              <option value="Responder">Responder (Field Unit)</option>
              <option value="Dispatcher">Dispatcher (Ops Center)</option>
              <option value="Supervisor">Supervisor (Management)</option>
              <option value="Admin">System Admin</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">
            Temp Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-violet-500 font-mono"
              placeholder="Auto-generated if empty"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>
          <p className="text-[10px] text-zinc-500 mt-1">
            User will be required to change this on first login.
          </p>
        </div>
      </form>
    </Modal>
  );
}
