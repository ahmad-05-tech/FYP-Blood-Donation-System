"use client";

import { Droplet, AlertTriangle, TrendingUp } from "lucide-react";
import GlobalKPICard from "@/components/common/dashboard/GlobalKPICard";

interface StockItem {
  bloodType: string;
  units: number;
  lastUpdated: string;
  status: "Optimal" | "Low" | "Critical";
}

interface InventoryStatsProps {
  stock: StockItem[];
}

export default function InventoryStats({ stock }: InventoryStatsProps) {
  const totalUnits = stock.reduce((acc, item) => acc + item.units, 0);
  const lowStockCount = stock.filter(item => item.status !== "Optimal").length;
  const stockHealth = stock.length > 0 
    ? Math.round(((stock.length - lowStockCount) / stock.length) * 100) 
    : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <GlobalKPICard
        title="Total Units"
        value={totalUnits}
        icon={Droplet}
        color="red"
        index={0}
      />
      <GlobalKPICard
        title="Low Stock Types"
        value={lowStockCount}
        icon={AlertTriangle}
        color="red"
        index={1}
      />
      <GlobalKPICard
        title="Stock Health"
        value={`${stockHealth}%`}
        icon={TrendingUp}
        color="red"
        index={2}
      />
    </div>
  );
}
