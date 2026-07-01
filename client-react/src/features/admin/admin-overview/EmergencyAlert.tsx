"use client";

import { AlertTriangle, ArrowRight } from "lucide-react";

export default function EmergencyAlert() {
  return (
    <div className="bg-linear-to-r from-red-50 to-red-100/50 border border-red-200 rounded-2xl px-5 py-2">
      <div className="flex items-center gap-5">
        <div className="relative">
          <div className="p-3 bg-[#9F0712] rounded-xl shadow-lg">
            <AlertTriangle className="text-white" size={24} />
          </div>
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
          </span>
        </div>
        <div className="flex-1">
          <p className="text-[#9F0712] font-bold text-lg">2 Emergency Blood Requests Pending Approval</p>
          <p className="text-red-600 text-sm mt-1">Requires immediate attention from the admin</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-[#9F0712] text-white font-semibold rounded-xl hover:bg-[#8a0610] transition-colors shadow-md cursor-pointer">
          Review Now
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
