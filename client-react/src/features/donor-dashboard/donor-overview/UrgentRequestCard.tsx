"use client";

import { MapPin, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface UrgentRequest {
  id: number;
  hospital: string;
  location: string;
  bloodGroup: string;
  urgency: string;
  distance: string;
}

interface UrgentRequestCardProps {
  request: UrgentRequest;
}

export default function UrgentRequestCard({ request }: UrgentRequestCardProps) {
  const navigate = useNavigate();

  const handleDonate = () => {
    navigate("/donor-dashboard/requests", { state: { selectedRequest: request } });
  };

  return (
    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-100 shadow-sm hover:border-red-100 transition-colors group">
      <div className="flex justify-between items-start gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold text-sm shrink-0">
            {request.bloodGroup}
          </span>
          <div className="min-w-0">
            <h4 className="font-bold text-[#1D3557] text-sm leading-tight truncate">
              {request.hospital}
            </h4>
            <div className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-400 mt-0.5 truncate">
              <MapPin size={10} />
              {request.location}
            </div>
          </div>
        </div>
        <span className="text-[9px] sm:text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full uppercase tracking-wide shrink-0">
          {request.urgency}
        </span>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-500">
          <MapPin size={12} className="shrink-0" />
          <span className="truncate">{request.distance} away</span>
        </div>
        <button 
          onClick={handleDonate}
          className="text-[10px] sm:text-xs font-bold text-white bg-[#1D3557] px-3 py-1.5 rounded-lg hover:bg-[#162944] transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
        >
          Donate
          <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}
