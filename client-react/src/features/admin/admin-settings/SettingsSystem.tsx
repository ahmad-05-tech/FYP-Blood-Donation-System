"use client";

import { Activity, BarChart3, HeartPulse, ShieldCheck, Syringe, TrendingUp } from "lucide-react";
import { useGetAdminDashboardQuery, useGetAdminInventoryQuery } from "@/store/features/admin/adminApi";

export default function SettingsSystem() {
  const { data: dashboard } = useGetAdminDashboardQuery();
  const { data: inventory } = useGetAdminInventoryQuery();

  const stats = [
    {
      icon: Activity,
      label: "Live donors",
      value: dashboard?.stats?.activeDonors ?? dashboard?.stats?.totalDonors ?? "-",
    },
    {
      icon: HeartPulse,
      label: "Open requests",
      value: dashboard?.stats?.pendingRequests ?? dashboard?.stats?.totalRequests ?? "-",
    },
    {
      icon: Syringe,
      label: "Inventory items",
      value: inventory?.inventory?.length ?? 0,
    },
    {
      icon: TrendingUp,
      label: "Monthly donations",
      value: dashboard?.chartData?.donations?.reduce((sum, item) => sum + Number(item.count ?? 0), 0) ?? 0,
    },
  ];

  const lowStockCount = (inventory?.inventory ?? []).filter((item: any) =>
    Number(item.available ?? 0) <= 10,
  ).length;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-semibold text-[#9F0712]">Platform Status</h2>
          <p className="text-sm text-gray-500 mt-1">
            Operational data is shown live. System-wide edits are not faked here.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium">
          <ShieldCheck size={16} />
          Read-only live metrics
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item) => (
          <div key={item.label} className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-gray-400 font-semibold">{item.label}</p>
                <p className="mt-2 text-2xl font-black text-gray-900">{item.value}</p>
              </div>
              <div className="h-11 w-11 rounded-2xl bg-white border border-[#9F0712]/10 text-[#9F0712] flex items-center justify-center shadow-sm">
                <item.icon size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-[#9F0712]/10 bg-[#9F0712]/5 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#9F0712]">
          <BarChart3 size={16} />
          Inventory warning summary
        </div>
        <p className="mt-2 text-sm text-gray-700">
          {lowStockCount} item{lowStockCount === 1 ? " is" : "s are"} currently at or below the
          configured low-stock threshold in the live inventory dataset.
        </p>
      </div>
    </div>
  );
}
