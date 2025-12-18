import React, { useState } from "react";
import { X, User, Mail, Shield, Lock, Briefcase } from "lucide-react";

export default function CreateUserModal({ isOpen, onClose, onCreate }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Responder",
    dept: "Police",
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // If not a responder, we can optionally clear the dept or send it as is (backend should ignore it)
    const finalData = {
      ...formData,
      dept: formData.role === "Responder" ? formData.dept : "N/A",
    };
    onCreate(finalData);

    // Reset form
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "Responder",
      dept: "Police",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in zoom-in duration-200">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-zinc-950">
          <h3 className="font-bold text-white text-lg">Create New User</h3>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase mb-1.5 ml-1">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 w-4 h-4 text-zinc-600" />
              <input
                required
                type="text"
                placeholder="Ex: John Doe"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase mb-1.5 ml-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 w-4 h-4 text-zinc-600" />
              <input
                required
                type="email"
                placeholder="user@agency.gov"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase mb-1.5 ml-1">
              Temp Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 w-4 h-4 text-zinc-600" />
              <input
                required
                type="text"
                placeholder="Auto-generated if empty"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-violet-500 font-mono"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
            </div>
          </div>

          {/* Role & Dept Grid - Conditional Layout */}
          <div
            className={`grid gap-4 ${
              formData.role === "Responder" ? "grid-cols-2" : "grid-cols-1"
            }`}
          >
            {/* Role Selection */}
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-1.5 ml-1">
                Role
              </label>
              <div className="relative">
                <Shield className="absolute left-3 top-2.5 w-4 h-4 text-zinc-600" />
                <select
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-violet-500 appearance-none"
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                >
                  <option value="Responder">Responder</option>
                  <option value="Dispatcher">Dispatcher</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
            </div>

            {/* Dept Selection - ONLY visible for Responders */}
            {formData.role === "Responder" && (
              <div className="animate-in fade-in slide-in-from-left-2 duration-300">
                <label className="block text-xs font-bold text-zinc-500 uppercase mb-1.5 ml-1">
                  Dept
                </label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-2.5 w-4 h-4 text-zinc-600" />
                  <select
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-violet-500 appearance-none"
                    value={formData.dept}
                    onChange={(e) =>
                      setFormData({ ...formData, dept: e.target.value })
                    }
                  >
                    <option>Police</option>
                    <option>Fire</option>
                    <option>Medical</option>
                    <option>HQ</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-xl text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-violet-900/20 transition-all"
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
