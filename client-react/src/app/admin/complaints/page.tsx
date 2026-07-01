"use client";

import { useState, useMemo } from "react";
import { MessageSquare } from "lucide-react";
import GlobalSummaryStats from "@/components/common/dashboard/GlobalSummaryStats";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import { toast } from "sonner";
import { Complaint } from "@/features/admin/admin-complaints/types";
import ComplaintFilters from "@/features/admin/admin-complaints/ComplaintFilters";
import ComplaintCard from "@/features/admin/admin-complaints/ComplaintCard";
import ComplaintModals from "@/features/admin/admin-complaints/ComplaintModals";
import {
  useDeleteAdminComplaintMutation,
  useGetAdminComplaintsQuery,
  useUpdateAdminComplaintStatusMutation,
} from "@/store/features/admin/adminApi";

const normalizeComplaintStatus = (status: string): "Pending" | "Resolved" | "Rejected" => {
  const normalized = status.toLowerCase();
  if (normalized === "resolved" || normalized === "closed") return "Resolved";
  if (normalized === "rejected" || normalized === "dismissed") return "Rejected";
  return "Pending";
};

const normalizePriority = (priority: string): "High" | "Medium" | "Low" => {
  const normalized = priority.toLowerCase();
  if (normalized === "critical" || normalized === "high") return "High";
  if (normalized === "medium") return "Medium";
  return "Low";
};

export default function ComplaintsPage() {
  const { data: complaintsData } = useGetAdminComplaintsQuery({});
  const [updateComplaintStatus, { isLoading: isUpdatingComplaint }] = useUpdateAdminComplaintStatusMutation();
  const [deleteComplaint, { isLoading: isDeletingComplaint }] = useDeleteAdminComplaintMutation();
  const complaints = useMemo<Complaint[]>(() => {
    return (complaintsData?.complaints ?? []).map((c: any) => ({
      id: c.id || c._id,
      from: c.from || c.reportedBy || "Unknown",
      subject: c.subject || c.title || "Untitled Complaint",
      category: c.category || "General",
      priority: normalizePriority(c.priority || "low"),
      status: normalizeComplaintStatus(c.status || "pending"),
      date: (c.createdDate || c.createdAt || new Date().toISOString()).split("T")[0],
      description: c.description || c.details || "No description provided.",
      email: c.email,
      phone: c.phone,
      resolution: c.resolution,
    }));
  }, [complaintsData]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedPriority, setSelectedPriority] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewingComplaint, setViewingComplaint] = useState<Complaint | null>(null);
  const [resolvingComplaint, setResolvingComplaint] = useState<Complaint | null>(null);
  const [resolutionText, setResolutionText] = useState("");

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesSearch = complaint.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          complaint.from.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "All" || complaint.status === selectedStatus;
    const matchesPriority = selectedPriority === "All" || complaint.priority === selectedPriority;
    const matchesCategory = selectedCategory === "All" || complaint.category === selectedCategory;
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  const statusOptions = useMemo(
    () => Array.from(new Set(complaints.map((c) => c.status))),
    [complaints],
  );

  const resolutionRate = useMemo(() => {
    if (complaints.length === 0) {
      return 0;
    }

    const resolvedCount = complaints.filter((c) => c.status === "Resolved").length;
    return Math.round((resolvedCount / complaints.length) * 100);
  }, [complaints]);

  const priorityOptions = useMemo(
    () => Array.from(new Set(complaints.map((c) => c.priority))),
    [complaints],
  );

  const categoryOptions = useMemo(
    () => ["All", ...Array.from(new Set(complaints.map((c) => c.category).filter(Boolean)))],
    [complaints],
  );

  const handleStatusChange = async (
    id: string | number,
    newStatus: "Pending" | "Resolved" | "Rejected",
    resolution?: string,
  ) => {
    try {
      await updateComplaintStatus({
        id: String(id),
        status: newStatus,
        resolution,
      }).unwrap();

      toast.success(`Complaint marked as ${newStatus}.`);
      setViewingComplaint(null);
      setResolvingComplaint(null);
      setResolutionText("");
    } catch {
      toast.error("Failed to update complaint status.");
    }
  };

  const handleDeleteComplaint = (id: string | number) => {
    toast("Are you sure you want to delete this complaint record?", {
      action: {
        label: "Delete",
        onClick: async () => {
          try {
            await deleteComplaint(String(id)).unwrap();
            toast.success("Complaint deleted successfully.");
          } catch {
            toast.error("Failed to delete complaint.");
          }
        },
      },
    });
  };

  return (
    <div className="space-y-6">
      <GlobalDashboardHeader 
        title="Complaints"
        description="Manage and resolve user complaints"
      />

      {(isUpdatingComplaint || isDeletingComplaint) && (
        <p className="text-sm text-gray-500">Applying complaint changes...</p>
      )}

      {/* Stats */}
      <GlobalSummaryStats 
        stats={[
          { label: "Total Complaints", value: complaints.length },
          { 
            label: "Pending", 
            value: complaints.filter(c => c.status === "Pending").length,
            badge: { text: "Requires Attention", type: "warning" as const }
          },
          { 
            label: "Resolved", 
            value: complaints.filter(c => c.status === "Resolved").length,
            badge: { text: "Completed", type: "success" as const }
          },
          { 
            label: "High Priority", 
            value: complaints.filter(c => c.priority === "High").length,
            badge: { text: "Critical", type: "error" as const, animate: true }
          }
        ]} 
        progress={{ label: "Resolution Rate", value: resolutionRate }} 
        className="mb-6"
      />

      {/* Filters */}
      <ComplaintFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        selectedPriority={selectedPriority}
        setSelectedPriority={setSelectedPriority}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        statuses={statusOptions}
        priorities={priorityOptions}
        categories={categoryOptions}
      />

      {/* Complaints List */}
      <div className="space-y-4">
        {filteredComplaints.map((complaint) => (
          <ComplaintCard
            key={complaint.id}
            complaint={complaint}
            onView={setViewingComplaint}
            onResolve={setResolvingComplaint}
            onReject={(id) => handleStatusChange(id, "Rejected")}
            onDelete={handleDeleteComplaint}
          />
        ))}
      </div>

      {filteredComplaints.length === 0 && (
        <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare size={32} className="text-gray-400" />
          </div>
          <p className="text-gray-500 text-lg">No complaints found matching your criteria.</p>
          <button 
            onClick={() => {
              setSearchQuery("");
              setSelectedStatus("All");
              setSelectedPriority("All");
              setSelectedCategory("All");
            }}
            className="mt-4 text-[#1D3557] font-medium hover:underline cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Modals */}
      <ComplaintModals
        viewingComplaint={viewingComplaint}
        setViewingComplaint={setViewingComplaint}
        resolvingComplaint={resolvingComplaint}
        setResolvingComplaint={setResolvingComplaint}
        resolutionText={resolutionText}
        setResolutionText={setResolutionText}
        handleStatusChange={handleStatusChange}
      />
    </div>
  );
}
