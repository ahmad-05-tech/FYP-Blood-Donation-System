"use client";

import { useMemo, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

interface DonationPoint {
  date: string;
  month: string;
  donations: number;
  requests: number;
}

interface DemandPoint {
  group: string;
  demand: number;
  stock: number;
}

interface ReportChartsProps {
  monthlyData: DonationPoint[];
  demandData: DemandPoint[];
}

export default function ReportCharts({ monthlyData, demandData }: ReportChartsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("6 Months");

  const filteredMonthlyData = useMemo(() => {
    if (selectedPeriod === "Year to Date") {
      const currentYear = new Date().getFullYear();
      return monthlyData.filter((point) => new Date(point.date).getFullYear() === currentYear);
    }

    if (selectedPeriod === "12 Months") {
      return monthlyData.slice(-12);
    }

    return monthlyData.slice(-6);
  }, [monthlyData, selectedPeriod]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Donations vs Requests */}
      <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-[#9F0712]">Donations vs Requests</h2>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#9F0712] cursor-pointer"
          >
            <option>6 Months</option>
            <option>12 Months</option>
            <option>Year to Date</option>
          </select>
        </div>
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={filteredMonthlyData}>
              <defs>
                <linearGradient id="colorDonations" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9F0712" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#9F0712" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6B7280" }} />
              <YAxis tick={{ fontSize: 12, fill: "#6B7280" }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '8px' }}
              />
              <Area type="monotone" dataKey="donations" stroke="#9F0712" strokeWidth={2} fillOpacity={1} fill="url(#colorDonations)" name="Donations" />
              <Area type="monotone" dataKey="requests" stroke="#EF4444" strokeWidth={2} fillOpacity={0} name="Requests" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#9F0712]" />
            <span className="text-sm text-gray-600">Donations</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
            <span className="text-sm text-gray-600">Requests</span>
          </div>
        </div>
      </div>

      {/* Blood Type Demand vs Stock */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <h2 className="text-xl font-bold text-[#1D3557] mb-1">Blood Type Demand vs Stock</h2>
        <p className="text-gray-500 text-sm mb-6">Current demand and available inventory</p>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={demandData} barSize={24} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
              <XAxis dataKey="group" tick={{ fontSize: 12, fill: "#6B7280" }} />
              <YAxis tick={{ fontSize: 12, fill: "#6B7280" }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                labelStyle={{ color: '#1F2937', fontWeight: 600 }}
              />
              <Bar dataKey="demand" fill="#DC2626" radius={[6, 6, 0, 0]} name="Demand" />
              <Bar dataKey="stock" fill="#1E40AF" radius={[6, 6, 0, 0]} name="Stock" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-8 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-600" />
            <span className="text-sm text-gray-600 font-medium">Demand</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-700" />
            <span className="text-sm text-gray-600 font-medium">Available Stock</span>
          </div>
        </div>
      </div>
    </div>
  );
}
