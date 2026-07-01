"use client";

import { useMemo, useState } from "react";
import { History, Search, Filter, X, MapPin, Droplet, Calendar, CheckCircle, Mail, User, Activity } from "lucide-react";
import HistoryCard from "@/features/donor-dashboard/donor-history/HistoryCard";
import GlobalKPICard from "@/components/common/dashboard/GlobalKPICard";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import { useGetDonorHistoryQuery, useHideDonorHistoryEntryMutation } from "@/store/features/donor/donorApi";
import type { DonationHistoryItem } from "@/store/features/donor/donor.types";
import { toast } from "sonner";

const kpiIcons = {
  "Total Units": History,
  "Last Donation": History,
  Milestones: History,
};

export default function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [selectedItem, setSelectedItem] = useState<DonationHistoryItem | null>(null);
  const [pendingDeleteItem, setPendingDeleteItem] = useState<DonationHistoryItem | null>(null);
  const { data, isLoading } = useGetDonorHistoryQuery();
  const [hideHistoryEntry, { isLoading: isDeleting }] = useHideDonorHistoryEntryMutation();

  const filteredHistory = (data?.history ?? []).filter((item) => {
    const matchesSearch =
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.date.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "All" || item.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const filterOptions = [
    "All",
    "Whole Blood Donation",
    "Platelets Donation",
    "Plasma Donation",
    "Organ Donation",
    "Blood Request",
  ];

  const selectedDetails = useMemo(() => {
    if (!selectedItem) return [];

    return [
      { label: "Record Type", value: selectedItem.title },
      { label: "Date", value: selectedItem.date },
      { label: "Location", value: selectedItem.location },
      { label: "Status", value: selectedItem.status },
      { label: "Certificate / Reference", value: selectedItem.certificateId },
      { label: "Blood Group", value: selectedItem.bloodGroup ?? "N/A" },
      { label: "Units", value: selectedItem.units ? `${selectedItem.units}` : selectedItem.amount },
      { label: "Urgency", value: selectedItem.urgency ?? "N/A" },
      { label: "Patient", value: selectedItem.patientName ?? "N/A" },
      { label: "Requester", value: selectedItem.requesterName ?? "N/A" },
      { label: "Contact", value: selectedItem.contact ?? "N/A" },
    ];
  }, [selectedItem]);

  const handleDeleteRecord = async (item: DonationHistoryItem) => {
    setPendingDeleteItem(item);
  };

  const confirmDeleteRecord = async () => {
    if (!pendingDeleteItem) return;

    try {
      await hideHistoryEntry({ sourceType: pendingDeleteItem.sourceType, sourceId: pendingDeleteItem.sourceId }).unwrap();
      toast.success("History record removed from your view");
      if (selectedItem?.sourceId === pendingDeleteItem.sourceId) {
        setSelectedItem(null);
      }
      setPendingDeleteItem(null);
    } catch {
      toast.error("Could not delete this history record");
    }
  };

  if (isLoading) {
    return <div className="min-h-[30vh] grid place-items-center text-gray-500 animate-pulse">Loading history...</div>;
  }

  return (
    <div className="space-y-6 pb-10">
      <GlobalDashboardHeader 
        title="Donation History"
        description="View and track your past blood donations and impact."
      />

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {(data?.stats ?? []).map((stat, index) => (
          <GlobalKPICard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            label={stat.label}
            icon={kpiIcons[stat.title as keyof typeof kpiIcons]}
            color={stat.color}
            index={index}
          />
        ))}
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search by location or date..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:border-[#1D3557] focus:ring-1 focus:ring-[#1D3557] outline-none"
          />
        </div>
        <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="pl-10 pr-8 py-2 rounded-lg border border-gray-200 focus:border-[#1D3557] focus:ring-1 focus:ring-[#1D3557] outline-none bg-white appearance-none cursor-pointer"
            >
                {filterOptions.map((option) => (
                  <option key={option} value={option}>
                    {option === 'All' ? 'All Types' : option}
                  </option>
                ))}
            </select>
        </div>
      </div>

      <div className="pr-2">
        <div className="grid grid-cols-1 gap-4">
          {filteredHistory.map((item, index) => (
            <HistoryCard
              key={item.id}
              item={item}
              index={index}
              onViewDetails={setSelectedItem}
              onDelete={handleDeleteRecord}
            />
          ))}
        </div>

        {/* Empty State (Hidden if data exists) */}
        {filteredHistory.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 border-dashed">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <History size={32} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">No donations found</h3>
            <p className="text-gray-500 text-sm mt-1 max-w-sm mx-auto">
              Try adjusting your search or filters to find what you&apos;re looking for.
            </p>
          </div>
        )}
      </div>

      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4 py-6 sm:px-6">
          <div className="w-full max-w-2xl max-h-[calc(100vh-3rem)] rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">History Details</p>
                <h3 className="text-xl font-black text-slate-900 mt-1">{selectedItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-colors"
                aria-label="Close details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedDetails.map((detail) => (
                  <div key={detail.label} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{detail.label}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 break-words">{detail.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleDeleteRecord(selectedItem)}
                  disabled={isDeleting}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700 transition-colors disabled:opacity-60"
                >
                  <Activity size={16} />
                  {isDeleting ? "Deleting..." : "Delete Record"}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {pendingDeleteItem && (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center px-4 py-6 sm:px-6">
          <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl border border-slate-200 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Confirm delete</p>
            <h3 className="mt-2 text-xl font-black text-slate-900">Remove this record?</h3>
            <p className="mt-3 text-sm text-slate-600">
              This will hide the record from your history view. The original donation record is not deleted globally.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:justify-end">
              <button
                type="button"
                onClick={() => setPendingDeleteItem(null)}
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteRecord}
                disabled={isDeleting}
                className="inline-flex items-center justify-center rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700 transition-colors disabled:opacity-60"
              >
                {isDeleting ? 'Deleting...' : 'Yes, delete it'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
