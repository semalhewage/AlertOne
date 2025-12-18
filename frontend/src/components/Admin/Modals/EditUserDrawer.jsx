import React, { useState, useEffect } from "react";
import {
  X,
  Save,
  User,
  Mail,
  Shield,
  Briefcase,
  RefreshCw,
  Power,
} from "lucide-react";

export default function EditUserDrawer({ isOpen, onClose, user, onSave }) {
  const [formData, setFormData] = useState(user || {});

  useEffect(() => {
    if (user) setFormData(user);
  }, [user]);

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
        />
      )}

      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-zinc-900 border-l border-zinc-800 shadow-2xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-950">
            <div>
              <h2 className="text-xl font-bold text-white">Edit User</h2>
              <p className="text-xs text-zinc-500 font-mono mt-1">
                {formData.id}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase ml-1 mb-1.5 block">
                  Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-zinc-600" />
                  <input
                    type="text"
                    value={formData.name || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:border-violet-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase ml-1 mb-1.5 block">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-zinc-600" />
                  <input
                    type="email"
                    value={formData.email || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:border-violet-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-zinc-500 uppercase ml-1 mb-1.5 block">
                    Role
                  </label>
                  <select
                    value={formData.role || "Responder"}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:border-violet-500 outline-none"
                  >
                    <option>Responder</option>
                    <option>Dispatcher</option>
                    <option>Admin</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-500 uppercase ml-1 mb-1.5 block">
                    Dept
                  </label>
                  <select
                    value={formData.dept || "Police"}
                    onChange={(e) =>
                      setFormData({ ...formData, dept: e.target.value })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:border-violet-500 outline-none"
                  >
                    <option>Police</option>
                    <option>Fire</option>
                    <option>Medical</option>
                    <option>HQ</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-zinc-800">
              <button className="w-full flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-violet-500 transition-colors group">
                <span className="flex items-center gap-3 text-sm text-white font-medium">
                  <RefreshCw className="w-4 h-4 text-zinc-500 group-hover:text-white" />{" "}
                  Reset Password
                </span>
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-xl bg-red-500/5 border border-red-500/20 hover:bg-red-500/10 transition-colors">
                <span className="flex items-center gap-3 text-sm text-red-400 font-bold">
                  <Power className="w-4 h-4" /> Deactivate Account
                </span>
              </button>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-zinc-800">
            <button
              onClick={() => {
                onSave(formData); // <--- FIXED: Must pass formData here!
                // onClose(); // Remove this if you want to wait for API success before closing
              }}
              className="w-full py-3 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-bold flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
