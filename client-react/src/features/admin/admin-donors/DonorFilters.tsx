"use client";

import { Search, Droplet, Filter } from "lucide-react";

interface DonorFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedBloodType: string;
  onBloodTypeChange: (type: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  bloodTypes: string[];
  statuses: string[];
}

export default function DonorFilters({
  searchQuery,
  onSearchChange,
  selectedBloodType,
  onBloodTypeChange,
  selectedStatus,
  onStatusChange,
  bloodTypes,
  statuses,
}: DonorFiltersProps) {
  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 border border-gray-100 shadow-sm">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search donors..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F0712] focus:border-transparent text-sm"
          />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Blood Type Filter */}
          <div className="flex items-center gap-2 flex-1 sm:flex-none">
            <Droplet className="text-gray-400 hidden sm:block" size={18} />
            <select
              value={selectedBloodType}
              onChange={(e) => onBloodTypeChange(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F0712] text-sm"
            >
              <option value="All">All Blood Types</option>
              {bloodTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2 flex-1 sm:flex-none">
            <Filter className="text-gray-400 hidden sm:block" size={18} />
            <select
              value={selectedStatus}
              onChange={(e) => onStatusChange(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F0712] text-sm"
            >
              <option value="All">All Status</option>
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
