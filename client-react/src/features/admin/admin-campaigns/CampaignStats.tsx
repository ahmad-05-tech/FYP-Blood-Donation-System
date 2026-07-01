"use client";

import { Calendar, TrendingUp, Target } from "lucide-react";
import GlobalKPICard from "@/components/common/dashboard/GlobalKPICard";

interface Campaign {
  id: number;
  status: string;
  targetUnits: number;
}

interface CampaignStatsProps {
  campaigns: Campaign[];
}

export default function CampaignStats({ campaigns }: CampaignStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <GlobalKPICard
        title="Active/Live"
        value={campaigns.filter(c => c.status === "Live").length}
        icon={TrendingUp}
        color="red"
        index={0}
      />
      <GlobalKPICard
        title="Upcoming"
        value={campaigns.filter(c => c.status === "Upcoming").length}
        icon={Calendar}
        color="red"
        index={1}
      />
      <GlobalKPICard
        title="Total Target"
        value={campaigns.reduce((acc, c) => acc + c.targetUnits, 0)}
        icon={Target}
        color="red"
        index={2}
      />
    </div>
  );
}
