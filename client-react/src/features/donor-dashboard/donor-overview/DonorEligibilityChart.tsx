"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { EligibilityChartPoint } from "@/store/features/donor/donor.types";

interface DonorEligibilityChartProps {
  data: EligibilityChartPoint[];
  hasLastDonation: boolean;
}

export default function DonorEligibilityChart({ data, hasLastDonation }: DonorEligibilityChartProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-xl font-bold text-[#9F0712] mb-1">Donation Eligibility</h2>
      <p className="text-gray-500 text-sm mb-6">
        {hasLastDonation
          ? "Recovery progress toward your next eligible donation date"
          : "Add your last donation date to track your next eligibility window"}
      </p>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="donorEligibilityReadiness" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9F0712" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#9F0712" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#6B7280" }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "#6B7280" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
              formatter={(value, name) => [
                `${value ?? 0}%`,
                name === "readiness" ? "Current progress" : "Recovery target",
              ]}
              labelFormatter={(label, payload) => {
                const point = payload?.[0]?.payload as { checkpointDate?: string } | undefined;
                return point?.checkpointDate ? `${label} • ${point.checkpointDate}` : label;
              }}
            />
            <Area
              type="monotone"
              dataKey="target"
              stroke="#CBD5E1"
              strokeWidth={2}
              fillOpacity={0}
              name="target"
            />
            <Area
              type="monotone"
              dataKey="readiness"
              stroke="#9F0712"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#donorEligibilityReadiness)"
              name="readiness"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-center gap-8 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#9F0712]" />
          <span className="text-sm text-gray-600 font-medium">Current progress</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-slate-300" />
          <span className="text-sm text-gray-600 font-medium">Recovery target</span>
        </div>
      </div>
    </div>
  );
}