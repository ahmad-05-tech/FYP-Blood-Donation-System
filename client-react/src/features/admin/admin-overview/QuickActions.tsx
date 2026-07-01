"use client";

import Link from "next/link";
import { 
  UserPlus, 
  FileText, 
  HeartPulse, 
  Calendar,
  CheckCircle,
  AlertTriangle
} from "lucide-react";

const actions = [
  {
    icon: UserPlus,
    label: "Add Donor",
    href: "/admin/donors"
  },
  {
    icon: HeartPulse,
    label: "New Request",
    href: "/admin/requests"
  },
  {
    icon: Calendar,
    label: "Schedule Campaign",
    href: "/admin/campaigns"
  },
  {
    icon: FileText,
    label: "Generate Report",
    href: "/admin/reports"
  },
  {
    icon: CheckCircle,
    label: "Review Complaints",
    href: "/admin/complaints"
  }
];

export default function QuickActions() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-lg font-semibold text-[#9F0712] mb-4">Quick Actions</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          
          return (
            <Link
              key={index}
              href={action.href}
              className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all group cursor-pointer"
            >
              <div className="p-2.5 rounded-lg bg-[#9F0712] text-white group-hover:scale-110 transition-transform">
                <Icon size={20} />
              </div>
              <span className="text-xs font-medium text-gray-600 text-center">
                {action.label}
              </span>
            </Link>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <AlertTriangle size={16} className="text-amber-500" />
          <span>3 pending approvals</span>
        </div>
      </div>
    </div>
  );
}
