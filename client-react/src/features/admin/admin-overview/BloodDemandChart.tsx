"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface BloodTypePoint {
  name: string;
  value: number;
  color: string;
}

interface BloodDemandChartProps {
  bloodTypeData: BloodTypePoint[];
}

export default function BloodDemandChart({ bloodTypeData }: BloodDemandChartProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-xl font-bold text-[#1D3557] mb-1">Blood Type Distribution</h2>
      <p className="text-gray-500 text-sm mb-6">Current stock distribution by blood group</p>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={bloodTypeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#6B7280" }} />
            <YAxis tick={{ fontSize: 12, fill: "#6B7280" }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
              labelStyle={{ color: '#1F2937', fontWeight: 600 }}
            />
            <Line type="monotone" dataKey="value" stroke="#1D3557" strokeWidth={3} dot={{ fill: '#1D3557' }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap justify-center gap-4 mt-2">
        {bloodTypeData.map((item) => (
          <div key={item.name} className="flex items-center gap-1.5 text-xs font-medium">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-gray-600">{item.name} ({item.value}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
}
