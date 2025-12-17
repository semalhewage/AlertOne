import React from "react";
import Drawer from "../../Shared/Drawer";
import { Save, RefreshCw, Power } from "lucide-react";

export default function EditUserDrawer({ isOpen, onClose, user, onSave }) {
  if (!user) return null;

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={`Edit ${user.name}`}>
      <div className="space-y-6">
        {/* Profile Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-zinc-800 pb-2">
            Profile Information
          </h3>
          <div>
            <label className="text-xs text-zinc-500 font-bold">
              Display Name
            </label>
            <input
              type="text"
              defaultValue={user.name}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white text-sm mt-1 focus:border-violet-500 outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-zinc-500 font-bold">Email</label>
            <input
              type="email"
              defaultValue={user.email}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white text-sm mt-1 focus:border-violet-500 outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-zinc-500 font-bold">Role</label>
            <select
              defaultValue={user.role}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white text-sm mt-1 focus:border-violet-500 outline-none"
            >
              <option>Responder</option>
              <option>Dispatcher</option>
              <option>Supervisor</option>
              <option>Admin</option>
            </select>
          </div>
        </div>

        {/* Security Actions */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-zinc-800 pb-2">
            Security & Access
          </h3>

          <button className="w-full flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-violet-500 transition-all group">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-zinc-950 rounded-lg text-zinc-400 group-hover:text-white">
                <RefreshCw className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-white">Reset Password</p>
                <p className="text-xs text-zinc-500">
                  Send password reset email
                </p>
              </div>
            </div>
          </button>

          <button className="w-full flex items-center justify-between p-3 rounded-xl bg-red-500/5 border border-red-500/20 hover:bg-red-500/10 transition-all group">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500/10 rounded-lg text-red-500">
                <Power className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-red-400">
                  Deactivate Account
                </p>
                <p className="text-xs text-red-500/50">Prevent future logins</p>
              </div>
            </div>
          </button>
        </div>

        {/* Save Bar */}
        <div className="pt-6 mt-6 border-t border-zinc-800">
          <button
            onClick={() => {
              onSave();
              onClose();
            }}
            className="w-full py-3 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>
      </div>
    </Drawer>
  );
}
