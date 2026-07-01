"use client";

import { Droplet, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import GlobalKPICard from "@/components/common/dashboard/GlobalKPICard";

interface BloodRequest {
  status: string;
  urgency: string;
}

interface RequestStatsProps {
  requests: BloodRequest[];
}

export default function RequestStats({ requests }: RequestStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <GlobalKPICard
        title="Total Requests"
        value={requests.length}
        icon={Droplet}
        color="red"
        index={0}
      />
      <GlobalKPICard
        title="Pending"
        value={requests.filter(r => r.status === "Pending").length}
        icon={Clock}
        color="red"
        index={1}
      />
      <GlobalKPICard
        title="Approved"
        value={requests.filter(r => r.status === "Approved").length}
        icon={CheckCircle}
        color="red"
        index={2}
      />
      <GlobalKPICard
        title="Emergency"
        value={requests.filter(r => r.urgency === "Emergency").length}
        icon={AlertTriangle}
        color="red"
        index={3}
      />
    </div>
  );
}
