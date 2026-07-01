"use client";

import { Search } from "lucide-react";

interface RecipientFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedBloodType: string;
  onBloodTypeChange: (type: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  bloodTypes: string[];
  statuses: string[];
}

export default function RecipientFilters({
  searchQuery,
  onSearchChange,
  selectedBloodType,
  onBloodTypeChange,
  selectedStatus,
  onStatusChange,
  bloodTypes,
  statuses,
}: RecipientFiltersProps) {
  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 border border-gray-100 shadow-sm">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search recipients..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F0712] text-sm"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={selectedBloodType}
            onChange={(e) => onBloodTypeChange(e.target.value)}
            className="w-full sm:w-auto px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F0712] text-sm"
          >
            {bloodTypes.map((type) => (
              <option key={type} value={type}>{type === "All" ? "All Blood Types" : type}</option>
            ))}
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            className="w-full sm:w-auto px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F0712] text-sm"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>{status === "All" ? "All Status" : status}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
