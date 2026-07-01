"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import ReportStats from "@/features/admin/admin-reports/ReportStats";
import ReportCharts from "@/features/admin/admin-reports/ReportCharts";
import ReportTable from "@/features/admin/admin-reports/ReportTable";
import {
  useGetAdminDashboardQuery,
  useGetAdminInventoryQuery,
  useGetAdminReportsQuery,
  useLazyExportAdminReportsQuery,
} from "@/store/features/admin/adminApi";
import { toast } from "sonner";

export default function ReportsPage() {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const { data: reportsData } = useGetAdminReportsQuery({});
  const { data: dashboardData } = useGetAdminDashboardQuery();
  const { data: inventoryData } = useGetAdminInventoryQuery();
  const [exportReports] = useLazyExportAdminReportsQuery();

  const normalizedReports = useMemo(
    () =>
      (reportsData?.reports ?? []).map((report) => ({
        id: report.id,
        title: report.title,
        generatedDate: report.generatedDate,
        type: report.type,
        status: report.status,
      })),
    [reportsData],
  );

  const donationChartData = useMemo(() => {
    const requestMap = new Map(
      (dashboardData?.chartData?.requests ?? []).map((point) => [point.date, point.count]),
    );

    return (dashboardData?.chartData?.donations ?? []).map((point) => ({
      date: point.date,
      month: new Date(point.date).toLocaleDateString(undefined, { month: "short" }),
      donations: point.count,
      requests: requestMap.get(point.date) ?? 0,
    }));
  }, [dashboardData]);

  const demandChartData = useMemo(() => {
    const demand = dashboardData?.chartData?.demand ?? [];
    const inventoryMap = new Map(
      (inventoryData?.inventory ?? []).map((item) => [item.bloodType, item.available]),
    );

    return demand.map((item) => ({
      group: item.bloodType,
      demand: item.needed,
      stock: inventoryMap.get(item.bloodType) ?? 0,
    }));
  }, [dashboardData, inventoryData]);

  const downloadBlob = (content: string, fileName: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExport = async (format: "csv" | "json") => {
    try {
      const response = await exportReports({ format }).unwrap();
      const date = new Date().toISOString().split("T")[0];
      if (format === "csv") {
        downloadBlob(response.content ?? "", `reports-${date}.csv`, "text/csv;charset=utf-8;");
      } else {
        downloadBlob(
          JSON.stringify(response.reports ?? [], null, 2),
          `reports-${date}.json`,
          "application/json;charset=utf-8;",
        );
      }
      setShowExportMenu(false);
      toast.success(`Report exported as ${format.toUpperCase()}.`);
    } catch {
      toast.error("Failed to export reports.");
    }
  };

  const handleDownloadReport = async (reportId: string) => {
    const report = normalizedReports.find((item) => item.id === reportId);
    if (!report) {
      toast.error("Report not found.");
      return;
    }

    const content = [
      `Report ID: ${report.id}`,
      `Title: ${report.title}`,
      `Type: ${report.type}`,
      `Status: ${report.status}`,
      `Generated: ${report.generatedDate}`,
    ].join("\n");

    downloadBlob(content, `${report.title.replace(/\s+/g, "-").toLowerCase()}.txt`, "text/plain;charset=utf-8;");
    toast.success("Report downloaded.");
  };

  return (
    <div className="space-y-6">
      <GlobalDashboardHeader 
        title="Reports & Analytics"
        description="View and download detailed reports"
        action={
          <div className="relative">
            <button 
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-[#9F0712] text-white rounded-lg font-medium hover:bg-[#8a0610] cursor-pointer"
            >
              <Download size={18} />
              Export Report
            </button>
            {showExportMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                <button
                  onClick={() => handleExport("json")}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  Export as JSON
                </button>
                <button
                  onClick={() => handleExport("csv")}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  Export as CSV
                </button>
              </div>
            )}
          </div>
        }
      />

      <ReportStats stats={dashboardData?.stats} />
      
      <ReportCharts monthlyData={donationChartData} demandData={demandChartData} />

      <ReportTable reports={normalizedReports} onDownload={handleDownloadReport} />
    </div>
  );
}
