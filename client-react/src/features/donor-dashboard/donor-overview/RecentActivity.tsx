"use client";

import { Droplet } from "lucide-react";
import { useNavigate } from "react-router-dom";

export interface RecentActivityItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  status: "Completed" | "Upcoming";
}

interface RecentActivityProps {
  items?: RecentActivityItem[];
}

const fallbackItems: RecentActivityItem[] = [
  {
    id: "demo-1",
    title: "Donated Whole Blood",
    subtitle: "City General Hospital • 450ml",
    date: "Dec 12, 2025",
    status: "Completed",
  },
  {
    id: "demo-2",
    title: "Donated Whole Blood",
    subtitle: "City General Hospital • 450ml",
    date: "Dec 12, 2025",
    status: "Completed",
  },
  {
    id: "demo-3",
    title: "Donated Whole Blood",
    subtitle: "City General Hospital • 450ml",
    date: "Dec 12, 2025",
    status: "Completed",
  },
];

export default function RecentActivity({ items }: RecentActivityProps) {
  const navigate = useNavigate();
  const displayItems = items?.length ? items : fallbackItems;

  const handleViewAll = () => {
    navigate("/donor-dashboard/history");
  };

  return (
    <div className="lg:col-span-2 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#1D3557]">Recent Activity</h2>
        <button 
          onClick={handleViewAll}
          className="text-sm text-[#9F0712] font-medium hover:underline cursor-pointer"
        >
          View All
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {displayItems.map((item) => (
          <div
            key={item.id}
            className="p-4 sm:p-5 border-b border-gray-50 last:border-none hover:bg-gray-50 transition-colors flex items-center gap-3 sm:gap-4"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center shrink-0">
              <Droplet size={18} className="sm:w-5 sm:h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-[#1D3557] text-sm sm:text-base truncate">
                {item.title}
              </h4>
              <p className="text-[10px] sm:text-xs text-gray-500 truncate">
                {item.subtitle}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs sm:text-sm font-bold text-[#1D3557]">{item.date}</p>
              <span
                className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-medium ${
                  item.status === "Completed"
                    ? "bg-green-100 text-green-700"
                    : "bg-amber-100 text-amber-700"
                }`}
              >
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
