"use client";

import { Droplet, HeartPulse, Users, TrendingUp } from "lucide-react";
import GlobalKPICard from "@/components/common/dashboard/GlobalKPICard";
import type { AdminDashboardStats } from "@/store/features/admin/admin.types";

interface ReportStatsProps {
  stats?: AdminDashboardStats;
}

export default function ReportStats({ stats }: ReportStatsProps) {
  const successRate = stats?.totalRequests
    ? `${Math.round(((stats.totalRequests - stats.pendingRequests) / stats.totalRequests) * 100)}%`
    : "0%";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
      <GlobalKPICard
        title="Total Donations"
        value={stats?.availableUnits ?? 0}
        icon={Droplet}
        color="red"
        trend={{ value: "From current inventory", isUp: true }}
        index={0}
      />
      <GlobalKPICard
        title="Total Requests"
        value={stats?.totalRequests ?? 0}
        icon={HeartPulse}
        color="red"
        trend={{ value: "Live requests", isUp: true }}
        index={1}
      />
      <GlobalKPICard
        title="Active Donors"
        value={stats?.activeDonors ?? 0}
        icon={Users}
        color="red"
        trend={{ value: "Registered active donors", isUp: true }}
        index={2}
      />
      <GlobalKPICard
        title="Success Rate"
        value={successRate}
        icon={TrendingUp}
        color="red"
        trend={{ value: "Processed requests", isUp: true }}
        index={3}
      />
    </div>
  );
}
