import React from "react";
import Modal from "../../Shared/Modal";
import { AlertTriangle } from "lucide-react";

export default function DeactivateUserModal({
  isOpen,
  onClose,
  user,
  onConfirm,
}) {
  if (!user) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Deactivate Account?"
      footer={
        <>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-zinc-400 hover:text-white transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-bold"
          >
            Yes, Deactivate
          </button>
        </>
      }
    >
      <div className="flex flex-col items-center text-center p-4">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4 text-red-500 border border-red-500/20">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Are you sure?</h3>
        <p className="text-zinc-400 text-sm">
          You are about to deactivate{" "}
          <span className="text-white font-bold">{user.name}</span>. They will
          immediately lose access to the system and all active sessions will be
          terminated.
        </p>
        <div className="mt-4 p-3 bg-zinc-950 rounded-lg border border-zinc-800 w-full text-left">
          <p className="text-xs text-zinc-500 font-mono">User ID: {user.id}</p>
          <p className="text-xs text-zinc-500 font-mono">Role: {user.role}</p>
        </div>
      </div>
    </Modal>
  );
}
