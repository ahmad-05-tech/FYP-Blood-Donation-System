"use client";

import { useState, useMemo } from "react";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import { toast } from "sonner";
import InventoryStats from "@/features/admin/admin-inventory/InventoryStats";
import { Minus, Plus, Search, Filter, Download } from "lucide-react";
import {
  useAdjustAdminInventoryUnitsMutation,
  useGetAdminInventoryQuery,
  useLazyExportAdminReportsQuery,
} from "@/store/features/admin/adminApi";

interface StockItem {
  bloodType: string;
  units: number;
  available?: number;
  reserved?: number;
  lastUpdated: string;
  status: "Optimal" | "Low" | "Critical";
}

export default function StockPage() {
  const { data: inventoryData } = useGetAdminInventoryQuery();
  const [adjustInventoryUnits, { isLoading: isAdjustingInventory }] = useAdjustAdminInventoryUnitsMutation();
  const [exportReports] = useLazyExportAdminReportsQuery();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Optimal" | "Low" | "Critical">("All");
  const [sortByLevel, setSortByLevel] = useState(false);

  // Transform API data to display format
  const stock = useMemo(() => {
    if (!inventoryData?.inventory) return [];
    
    return inventoryData.inventory.map(item => {
      let status: "Optimal" | "Low" | "Critical" = "Optimal";
      if (item.available < 10) status = "Critical";
      else if (item.available < 20) status = "Low";
      
      return {
        bloodType: item.bloodType,
        units: item.available || 0,
        available: item.available,
        reserved: item.reserved,
        lastUpdated: item.lastUpdated || new Date().toISOString().split("T")[0],
        status,
      };
    });
  }, [inventoryData]);

  const handleUpdateUnits = async (bloodType: string, delta: number) => {
    try {
      await adjustInventoryUnits({ bloodType, delta }).unwrap();
      toast.success(`Updated ${bloodType} inventory by ${delta > 0 ? "+" : ""}${delta} unit.`);
    } catch {
      toast.error(`Failed to update inventory for ${bloodType}.`);
    }
  };

  const handleExportInventory = async () => {
    try {
      const response = await exportReports({ format: "csv" }).unwrap();
      const content = response.content ?? "";
      const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `admin-report-${new Date().toISOString().split("T")[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success("Inventory report exported.");
    } catch {
      toast.error("Failed to export inventory report.");
    }
  };

  const filteredStock = useMemo(() => {
    const statusRank: Record<"Optimal" | "Low" | "Critical", number> = {
      Critical: 0,
      Low: 1,
      Optimal: 2,
    };

    const rows = stock.filter((item) => {
      const matchesSearch = item.bloodType.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    if (!sortByLevel) {
      return rows;
    }

    return [...rows].sort((a, b) => statusRank[a.status] - statusRank[b.status]);
  }, [searchQuery, sortByLevel, statusFilter, stock]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <GlobalDashboardHeader 
        title="Inventory Management"
        description="Real-time monitoring and control of blood bank reserves"
        action={
          <button
            onClick={handleExportInventory}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-[#1D3557] text-white rounded-lg hover:bg-[#152842] transition-colors text-sm font-medium cursor-pointer"
          >
            <Download size={16} />
            Export Report
          </button>
        }
      />

      {isAdjustingInventory && <p className="text-sm text-gray-500">Updating inventory...</p>}

      <InventoryStats stock={stock} />

      {/* Control Bar */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between lg:items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text"
            placeholder="Search blood type..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D3557]/10 focus:border-[#1D3557] transition-all text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <button
            onClick={() =>
              setStatusFilter((prev) =>
                prev === "All" ? "Critical" : prev === "Critical" ? "Low" : prev === "Low" ? "Optimal" : "All",
              )
            }
            className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium min-w-[10rem] cursor-pointer"
          >
            <Filter size={16} />
            Filter: {statusFilter}
          </button>
          <button
            onClick={() => setSortByLevel((prev) => !prev)}
            className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-nowrap min-w-[11rem] cursor-pointer"
          >
            Sort by: {sortByLevel ? "Critical First" : "Default"}
          </button>
        </div>
      </div>

      {/* Inventory Table (Desktop/Tablet) & Cards (Mobile) */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Desktop/Tablet Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full min-w-[900px] text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Blood Type</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Stock Level</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Last Updated</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredStock.map((item) => (
                <tr key={item.bloodType} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#9F0712]/5 flex items-center justify-center text-[#9F0712] font-bold text-sm border border-[#9F0712]/10">
                        {item.bloodType}
                      </div>
                      <span className="font-semibold text-gray-900">{item.bloodType} Negative/Positive</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-gray-900">{item.units} Units</span>
                      <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            item.status === 'Critical' ? 'bg-red-500' : 
                            item.status === 'Low' ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(100, (item.units / 80) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      item.status === "Optimal" ? "bg-green-50 text-green-700 border-green-100" :
                      item.status === "Low" ? "bg-yellow-50 text-yellow-700 border-yellow-100" :
                      "bg-red-50 text-red-700 border-red-100"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {item.lastUpdated}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end">
                      <div className="flex items-center bg-gray-50 border border-gray-100 rounded-lg p-1 shadow-sm">
                        <button 
                          onClick={() => handleUpdateUnits(item.bloodType, -1)}
                          className="p-1.5 hover:bg-white hover:text-red-600 rounded-md transition-all text-gray-500 cursor-pointer"
                          title="Reduce Stock"
                        >
                          <Minus size={14} />
                        </button>
                        <div className="w-px h-4 bg-gray-200 mx-1" />
                        <button 
                          onClick={() => handleUpdateUnits(item.bloodType, 1)}
                          className="p-1.5 hover:bg-white hover:text-green-600 rounded-md transition-all text-gray-500 cursor-pointer"
                          title="Add Stock"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-gray-100">
          {filteredStock.map((item) => (
            <div key={item.bloodType} className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#9F0712]/5 flex items-center justify-center text-[#9F0712] font-bold text-sm border border-[#9F0712]/10">
                    {item.bloodType}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{item.bloodType} Blood Group</h4>
                    <p className="text-xs text-gray-500">Updated: {item.lastUpdated}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                  item.status === "Optimal" ? "bg-green-50 text-green-700 border-green-100" :
                  item.status === "Low" ? "bg-yellow-50 text-yellow-700 border-yellow-100" :
                  "bg-red-50 text-red-700 border-red-100"
                }`}>
                  {item.status}
                </span>
              </div>

              <div className="flex items-end justify-between">
                <div className="space-y-1.5 flex-1 pr-4">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-500 font-medium">Stock Level</span>
                    <span className="text-gray-900 font-bold">{item.units} Units</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        item.status === 'Critical' ? 'bg-red-500' : 
                        item.status === 'Low' ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(100, (item.units / 80) * 100)}%` }}
                    />
                  </div>
                </div>
                
                <div className="flex items-center bg-gray-50 border border-gray-100 rounded-xl p-1 shadow-sm">
                  <button 
                    onClick={() => handleUpdateUnits(item.bloodType, -1)}
                    className="p-2 hover:bg-white hover:text-red-600 rounded-lg transition-all text-gray-500 active:scale-95"
                  >
                    <Minus size={16} />
                  </button>
                  <div className="w-px h-6 bg-gray-200 mx-1" />
                  <button 
                    onClick={() => handleUpdateUnits(item.bloodType, 1)}
                    className="p-2 hover:bg-white hover:text-green-600 rounded-lg transition-all text-gray-500 active:scale-95"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filteredStock.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-gray-500 text-sm">No blood types found matching &ldquo;{searchQuery}&rdquo;</p>
          </div>
        )}
      </div>
    </div>
  );
}
