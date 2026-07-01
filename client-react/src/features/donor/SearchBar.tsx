'use client';
import React from 'react';
import { FaMagnifyingGlass, FaXmark, FaChevronDown } from 'react-icons/fa6';

interface SearchBarProps {
  query: string;
  setQuery: (value: string) => void;
  bloodGroupFilter: string;
  setBloodGroupFilter: (value: string) => void;
}

const SearchAndFilters: React.FC<SearchBarProps> = ({ 
  query, setQuery, bloodGroupFilter, setBloodGroupFilter 
}) => {
  const hasFilters = Boolean(query || bloodGroupFilter);

  return (
    <div className="relative max-w-6xl mx-auto mb-14 px-4">
      <div className="bg-white p-4 md:p-5 rounded-3xl shadow-xl shadow-slate-900/5 border border-slate-200/80 flex flex-col xl:flex-row xl:items-center gap-4">
        
        {/* Search Bar */}
        <div className="relative w-full xl:flex-1 xl:min-w-[320px] group">
          <FaMagnifyingGlass className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors duration-300 ${query ? 'text-[#9F0712]' : 'text-slate-400'}`} />
          <input
            type="text"
            placeholder="Search donors by name, city, or address"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-[#1D3557] font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#1D3557]/30 focus:ring-4 focus:ring-[#1D3557]/8 transition-all outline-none"
          />
          {query && (
            <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 hover:bg-slate-100 rounded-full">
              <FaXmark className="text-slate-400 hover:text-[#9F0712]" />
            </button>
          )}
        </div>

        {/* Filters Group */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap xl:flex-nowrap items-stretch sm:items-center gap-3 w-full xl:w-auto xl:flex-shrink-0">
          <div className="grid grid-cols-1 gap-2 w-full sm:w-auto">
            {/* Blood Group */}
            <div className="relative w-full sm:min-w-[220px]">
              <select
                value={bloodGroupFilter}
                onChange={(e) => setBloodGroupFilter(e.target.value)}
                className={`w-full appearance-none px-4 py-3.5 bg-slate-50 border rounded-2xl text-sm font-semibold outline-none cursor-pointer pr-10 transition-colors ${
                  bloodGroupFilter ? 'border-[#9F0712]/30 text-[#9F0712] bg-red-50/50' : 'border-slate-200 text-[#1D3557]'
                }`}
              >
                <option value="">All Blood Groups</option>
                <option value="A+">A+ Positive</option>
                <option value="A-">A- Negative</option>
                <option value="B+">B+ Positive</option>
                <option value="B-">B- Negative</option>
                <option value="AB+">AB+ Positive</option>
                <option value="AB-">AB- Negative</option>
                <option value="O+">O+ Positive</option>
                <option value="O-">O- Negative</option>
              </select>
              <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-slate-500 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="w-full sm:w-auto xl:pl-2 xl:flex-shrink-0">
          <div className="flex w-full sm:inline-flex items-center justify-center sm:justify-start gap-2 px-3 py-3 sm:py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Verified donors only
          </div>
        </div>
      </div>

      {/* Clear Filters Button */}
      {hasFilters && (
        <button 
          onClick={() => {setQuery(""); setBloodGroupFilter("");}}
          className="absolute -bottom-9 left-6 text-[11px] font-semibold text-[#9F0712] hover:text-[#7e0710] transition-colors"
        >
          Clear filters
        </button>
      )}
    </div>
  );
};

export default SearchAndFilters;