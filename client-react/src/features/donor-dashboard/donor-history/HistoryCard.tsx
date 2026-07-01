"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Droplet, CheckCircle, Eye, Trash2 } from "lucide-react";
import type { DonationHistoryItem } from "@/store/features/donor/donor.types";

interface HistoryCardProps {
  item: DonationHistoryItem;
  index: number;
  onViewDetails: (item: DonationHistoryItem) => void;
  onDelete: (item: DonationHistoryItem) => void;
}

export default function HistoryCard({ item, index, onViewDetails, onDelete }: HistoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all group"
    >
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        {/* Date Box */}
        <div className="flex-shrink-0 flex flex-row md:flex-col items-center gap-2 md:gap-0 bg-red-50 text-red-700 px-4 py-3 rounded-lg min-w-[100px] text-center">
          <Calendar size={18} className="md:mb-1" />
          <span className="text-sm font-bold block">{item.date}</span>
        </div>

        {/* Details */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1">
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide flex items-center gap-1">
              <MapPin size={12} /> Location
            </p>
            <p className="text-sm font-semibold text-[#1D3557]">{item.location}</p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide flex items-center gap-1">
              <Droplet size={12} /> Type
            </p>
            <p className="text-sm font-semibold text-[#1D3557]">{item.type} <span className="text-gray-400 text-xs">({item.amount})</span></p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide flex items-center gap-1">
              <CheckCircle size={12} /> Status
            </p>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">
              {item.status}
            </span>
          </div>

          <div className="space-y-1 sm:col-span-2 lg:col-span-3 flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => onViewDetails(item)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <Eye size={14} />
              View Details
            </button>
            <button
              type="button"
              onClick={() => onDelete(item)}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 transition-colors"
            >
              <Trash2 size={14} />
              Delete Record
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
