"use client";

import { Search, Filter, AlertTriangle } from "lucide-react";

interface RequestFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  selectedUrgency: string;
  onUrgencyChange: (urgency: string) => void;
  statuses: string[];
  urgencies: string[];
}

export default function RequestFilters({
  searchQuery,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  selectedUrgency,
  onUrgencyChange,
  statuses,
  urgencies,
}: RequestFiltersProps) {
  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 border border-gray-200 shadow-sm">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search by patient or hospital..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F0712] text-sm"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2 flex-1 sm:flex-none">
            <Filter className="text-gray-400 hidden sm:block" size={18} />
            <select
              value={selectedStatus}
              onChange={(e) => onStatusChange(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F0712] cursor-pointer text-sm"
            >
              <option value="All">All Status</option>
              {statuses.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2 flex-1 sm:flex-none">
            <AlertTriangle className="text-gray-400 hidden sm:block" size={18} />
            <select
              value={selectedUrgency}
              onChange={(e) => onUrgencyChange(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F0712] cursor-pointer text-sm"
            >
              <option value="All">All Urgency</option>
              {urgencies.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
