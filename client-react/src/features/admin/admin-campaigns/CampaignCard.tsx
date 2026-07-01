"use client";

import { Calendar, MapPin, Users, Edit, Trash2, Eye, Droplet } from "lucide-react";

interface Campaign {
  id: string | number;
  title: string;
  location: string;
  date: string;
  startTime: string;
  endTime: string;
  status: "Upcoming" | "Live" | "Completed";
  targetUnits: number;
  collectedUnits: number;
  registeredDonors: number;
  description: string;
}

interface CampaignCardProps {
  campaign: Campaign;
  onEdit: (campaign: Campaign) => void;
  onDelete: (id: string | number) => void;
  onView: (campaign: Campaign) => void;
}

export default function CampaignCard({ campaign, onEdit, onDelete, onView }: CampaignCardProps) {
  const participationCount = campaign.collectedUnits > 0 ? campaign.collectedUnits : campaign.registeredDonors;
  const progress = campaign.targetUnits > 0
    ? Math.min(100, Math.round((participationCount / campaign.targetUnits) * 100))
    : 0;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Upcoming": return "bg-blue-100 text-blue-700";
      case "Live": return "bg-green-100 text-green-700 animate-pulse";
      case "Completed": return "bg-gray-100 text-gray-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${getStatusColor(campaign.status)}`}>
            {campaign.status}
          </span>
          <div className="flex gap-1">
            <button onClick={() => onEdit(campaign)} className="p-2 hover:bg-gray-100 rounded-lg text-red-500 cursor-pointer transition-colors"><Edit size={16} /></button>
            <button onClick={() => onDelete(campaign.id)} className="p-2 hover:bg-gray-100 rounded-lg text-[#9F0712] cursor-pointer transition-colors"><Trash2 size={16} /></button>
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-[#9F0712] mb-2">{campaign.title}</h3>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar size={14} />
            <span>{campaign.date} ({campaign.startTime} - {campaign.endTime})</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <MapPin size={14} />
            <span>{campaign.location}</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Target Progress</span>
            <span className="font-bold text-[#9F0712]">{progress}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#9F0712] rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-xs text-gray-400">
            <span className="flex items-center gap-1"><Droplet size={12} /> {participationCount}/{campaign.targetUnits} Participants</span>
            <span className="flex items-center gap-1"><Users size={12} /> {campaign.registeredDonors} Registered</span>
          </div>
        </div>
      </div>
      
      <button 
        onClick={() => onView(campaign)}
        className="w-full py-4 bg-gray-50 hover:bg-gray-100 text-[#9F0712] font-bold text-sm transition-colors border-t border-gray-100 flex items-center justify-center gap-2 cursor-pointer"
      >
        <Eye size={16} />
        Manage Drive
      </button>
    </div>
  );
}
