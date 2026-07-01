"use client";

import { Trash2 } from "lucide-react";

interface DangerZoneProps {
  onDelete: () => void;
  isDeleting?: boolean;
}

export default function DangerZone({ onDelete, isDeleting = false }: DangerZoneProps) {
  return (
    <section className="bg-red-50 rounded-2xl border border-red-100 shadow-sm overflow-hidden">
      <div className="p-6">
        <h2 className="text-lg font-bold text-red-700 flex items-center gap-2">
          <Trash2 size={20} />
          Danger Zone
        </h2>
        <p className="text-sm text-red-600/80 mt-1">Permanent actions for your account.</p>
        
        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-white rounded-xl border border-red-100">
          <div>
              <p className="font-semibold text-gray-800">Delete Account</p>
              <p className="text-xs text-gray-500">Once you delete your account, there is no going back. Please be certain.</p>
          </div>
          <button onClick={onDelete} disabled={isDeleting} className="px-4 py-2 bg-white border border-red-200 text-red-600 font-bold rounded-lg hover:bg-red-50 transition-colors text-sm whitespace-nowrap disabled:opacity-50">
              {isDeleting ? 'Deleting...' : 'Delete Account'}
          </button>
        </div>
      </div>
    </section>
  );
}
