"use client";

import { useMemo, useState } from "react";
import { FileText, Download, Filter } from "lucide-react";

interface ReportItem {
  id: string;
  title: string;
  generatedDate: string;
  type: string;
  status: string;
}

interface ReportTableProps {
  reports: ReportItem[];
  onDownload: (reportId: string) => void;
}

export default function ReportTable({ reports, onDownload }: ReportTableProps) {
  const [selectedType, setSelectedType] = useState("All");
  const reportTypes = useMemo(
    () => ["All", ...Array.from(new Set(reports.map((r) => r.type).filter(Boolean)))],
    [reports],
  );

  const filteredReports = selectedType === "All" 
    ? reports 
    : reports.filter(r => r.type === selectedType);

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="p-5 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-lg font-semibold text-[#9F0712]">Available Reports</h2>
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-400" />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#9F0712] cursor-pointer"
          >
            {reportTypes.map((type) => (
              <option key={type} value={type}>{type === "All" ? "All Types" : type}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="divide-y divide-gray-100">
        {filteredReports.map((report) => (
          <div key={report.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-50 rounded-xl">
                <FileText size={20} className="text-[#9F0712]" />
              </div>
              <div>
                <p className="font-medium text-[#9F0712]">{report.title}</p>
                <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                  <span>{report.type}</span>
                  <span>•</span>
                  <span>{new Date(report.generatedDate).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{report.status}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onDownload(report.id)}
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-[#9F0712] transition-colors cursor-pointer"
                title="Download"
              >
                <Download size={18} />
              </button>
            </div>
          </div>
        ))}
        {filteredReports.length === 0 && (
          <div className="p-8 text-center text-gray-500">No reports available for this filter.</div>
        )}
      </div>
    </div>
  );
}
