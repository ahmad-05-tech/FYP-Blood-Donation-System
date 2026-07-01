"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, AlertCircle, Eye } from "lucide-react";

interface Appointment {
  _id?: string;
  id?: number | string;
  hospital: string;
  date: string;
  time: string;
  location: string;
  status: string;
  type: string;
}

interface AppointmentCardProps {
  apt: Appointment;
  index: number;
  activeTab: 'upcoming' | 'past';
  onViewDetails?: (appointment: Appointment) => void;
  onCancel?: (id: string) => void;
}

export default function AppointmentCard({ apt, index, activeTab, onViewDetails, onCancel }: AppointmentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6 md:items-center"
    >
      {/* Date Block */}
      <div className="flex-shrink-0 w-full md:w-auto flex md:flex-col items-center justify-between md:justify-center bg-blue-50 text-[#1D3557] px-6 py-4 rounded-xl">
        <span className="text-xs font-bold uppercase tracking-wider opacity-70">
          {new Date(apt.date).toLocaleString('default', { month: 'short' })}
        </span>
        <span className="text-2xl font-bold">
          {new Date(apt.date).getDate()}
        </span>
        <span className="text-xs opacity-70 font-medium">
          {new Date(apt.date).getFullYear()}
        </span>
      </div>

      {/* Details */}
      <div className="flex-1 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-[#1D3557]">{apt.hospital}</h3>
        </div>
        
        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1.5">
            <Clock size={16} className="text-[#9F0712]" />
            {apt.time}
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={16} className="text-[#9F0712]" />
            {apt.location}
          </div>
           <div className="flex items-center gap-1.5">
            <AlertCircle size={16} className="text-[#9F0712]" />
            {apt.type}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-row md:flex-col gap-2 w-full md:w-auto">
        <button
          type="button"
          onClick={() => onViewDetails?.(apt)}
          className="flex-1 md:flex-none px-4 py-2 bg-slate-50 text-slate-700 font-medium rounded-lg hover:bg-slate-100 transition-colors text-sm inline-flex items-center justify-center gap-2"
        >
          <Eye size={16} />
          View
        </button>

        {activeTab === 'upcoming' && (
          <button 
            onClick={() => apt._id && onCancel?.(apt._id)}
            className="flex-1 md:flex-none px-4 py-2 bg-red-50 text-red-700 font-medium rounded-lg hover:bg-red-100 transition-colors text-sm"
          >
            Cancel
          </button>
        )}
      </div>
    </motion.div>
  );
}
