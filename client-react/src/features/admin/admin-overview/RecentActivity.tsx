"use client";

import Link from "next/link";
import { UserPlus, CheckCircle, Droplet, Calendar, Clock } from "lucide-react";

interface ActivityItem {
  id: string;
  icon: typeof UserPlus;
  text: string;
  time: string;
}

interface RecentActivityProps {
  activities: ActivityItem[];
}

export default function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#9F0712]">Recent Activity</h2>
            <p className="text-gray-500 mt-1">Latest updates from your blood donation system</p>
          </div>
          <Link href="/admin/requests" className="text-sm text-[#9F0712] hover:text-[#9F0712]/80 font-medium cursor-pointer">
            View All
          </Link>
        </div>
      </div>
      <div className="divide-y divide-gray-100">
        {activities.map((activity) => (
          <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="p-2.5 rounded-xl bg-red-50">
                <activity.icon size={20} className="text-[#9F0712]" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800">{activity.text}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Clock size={12} className="text-gray-400" />
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
        {activities.length === 0 && (
          <div className="p-6 text-center text-gray-500">No recent activity available.</div>
        )}
      </div>
    </div>
  );
}
