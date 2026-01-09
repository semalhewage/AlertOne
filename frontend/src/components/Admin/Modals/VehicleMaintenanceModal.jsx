import React from "react";
import Modal from "../../Shared/Modal";
import { Wrench, AlertTriangle } from "lucide-react";

export default function VehicleMaintenanceModal({
  isOpen,
  onClose,
  vehicle,
  onConfirm,
}) {
  if (!vehicle) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Set Maintenance Status"
      footer={
        <>
          <button
            onClick={onClose}
            className="px-4 py-2 text-zinc-400 hover:text-white text-sm"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg text-sm font-bold"
          >
            Confirm Maintenance
          </button>
        </>
      }
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center border border-orange-500/20 text-orange-500">
          <Wrench className="w-8 h-8" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">
            Take {vehicle.id} Offline?
          </h3>
          <p className="text-zinc-400 text-sm mt-1">
            This vehicle will be marked as <b>Unavailable</b> in the Dispatcher
            system. It cannot be assigned to new incidents until maintenance is
            cleared.
          </p>
        </div>

        <div className="w-full text-left bg-zinc-950 p-3 rounded-xl border border-zinc-800">
          <label className="text-xs font-bold text-zinc-500 mb-1 block">
            Maintenance Note
          </label>
          <textarea
            className="w-full bg-transparent text-white text-sm focus:outline-none resize-none"
            rows="2"
            placeholder="Reason (e.g., Oil Change, Engine Check)..."
          ></textarea>
        </div>
      </div>
    </Modal>
  );
}
