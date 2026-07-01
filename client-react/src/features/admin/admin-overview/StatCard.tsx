"use client";

import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
}

export default function StatCard({ title, value, icon: Icon, color }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[#9F0712]">{title}</p>
          <p className="text-3xl font-bold text-[#9F0712] mt-2">{value}</p>
        </div>
        <div 
          className="p-3 rounded-xl"
          style={{ backgroundColor: color + '15' }}
        >
          <Icon size={24} style={{ color }} />
        </div>
      </div>
    </div>
  );
}
