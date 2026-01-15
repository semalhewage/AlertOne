import React from "react";
import { AlertTriangle } from "lucide-react";

export default function DeactivateUserModal({
  isOpen,
  onClose,
  user,
  onConfirm,
}) {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in zoom-in duration-200">
      <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center shadow-2xl">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/20">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>

        <h3 className="text-xl font-bold text-white mb-2">
          Deactivate Account?
        </h3>
        <p className="text-zinc-400 text-sm mb-6">
          Are you sure you want to deactivate{" "}
          <strong className="text-white">{user.name}</strong>? They will lose
          access immediately.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-900/20 transition-colors"
          >
            Yes, Deactivate
          </button>
        </div>
      </div>
    </div>
  );
}
