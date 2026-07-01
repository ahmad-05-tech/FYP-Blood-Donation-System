"use client";

import GlobalSummaryStats from "@/components/common/dashboard/GlobalSummaryStats";

interface Recipient {
  status: string;
  lastReceived: string;
}

interface RecipientStatsProps {
  recipients: Recipient[];
}

export default function RecipientStats({ recipients }: RecipientStatsProps) {
  const stats = [
    { 
      label: "Total Recipients", 
      value: recipients.length 
    },
    { 
      label: "Active Cases", 
      value: recipients.filter(r => r.status === "Active").length,
      badge: { text: "Monitoring", type: "info" as const }
    },
    { 
      label: "Fulfilled This Month", 
      value: recipients.filter(r => r.lastReceived.startsWith("2026-02")).length,
      badge: { text: "Success", type: "success" as const }
    }
  ];

  return (
    <GlobalSummaryStats 
      stats={stats} 
      progress={{ label: "Request Satisfaction", value: 92 }} 
      className="mb-6"
    />
  );
}
