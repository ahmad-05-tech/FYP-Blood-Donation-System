"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface BloodDonationPoint {
  month: string;
  donations: number;
  requests: number;
}

interface BloodDonationChartProps {
  data: BloodDonationPoint[];
}

export default function BloodDonationChart({ data }: BloodDonationChartProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-xl font-bold text-[#9F0712] mb-1">Monthly Donations & Requests</h2>
      <p className="text-gray-500 text-sm mb-6">Blood collection trends over time</p>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorDonations" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9F0712" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#701c1c" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6B7280" }} />
            <YAxis tick={{ fontSize: 12, fill: "#6B7280" }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
              labelStyle={{ color: '#1F2937', fontWeight: 600 }}
            />
            <Area type="monotone" dataKey="donations" stroke="#9F0712" strokeWidth={3} fillOpacity={1} fill="url(#colorDonations)" name="Donations" />
            <Area type="monotone" dataKey="requests" stroke="#DC2626" strokeWidth={3} fillOpacity={0} name="Requests" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-center gap-8 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#9F0712]" />
          <span className="text-sm text-gray-600 font-medium">Donations</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-600" />
          <span className="text-sm text-gray-600 font-medium">Requests</span>
        </div>
      </div>
    </div>
  );
}
