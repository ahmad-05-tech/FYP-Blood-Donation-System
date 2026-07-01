"use client";

import GlobalSummaryStats from "@/components/common/dashboard/GlobalSummaryStats";

interface Donor {
  status: string;
  totalDonations: number;
}

interface DonorStatsProps {
  donors: Donor[];
}

export default function DonorStats({ donors }: DonorStatsProps) {
  const stats = [
    { 
      label: "Total Donors", 
      value: donors.length,
      badge: { text: "+5%", type: "success" as const }
    },
    { 
      label: "Active Donors", 
      value: donors.filter(d => d.status === "Active").length,
      badge: { text: "+2%", type: "success" as const }
    },
    { 
      label: "Total Donations", 
      value: donors.reduce((acc, d) => acc + d.totalDonations, 0),
      badge: { text: "+10%", type: "success" as const }
    }
  ];

  return (
    <GlobalSummaryStats 
      stats={stats} 
      progress={{ label: "Donor Activity Rate", value: 72 }} 
      className="mb-6"
    />
  );
}
