"use client";

import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import { toast } from "sonner";
import RequestStats from "@/features/admin/admin-requests/RequestStats";
import RequestFilters from "@/features/admin/admin-requests/RequestFilters";
import RequestTable from "@/features/admin/admin-requests/RequestTable";
import RequestModals from "@/features/admin/admin-requests/RequestModals";
import {
  useCreateAdminRequestMutation,
  useDeleteAdminRequestMutation,
  useGetAdminRequestsQuery,
  useUpdateAdminRequestMutation,
  useUpdateAdminRequestStatusMutation,
} from "@/store/features/admin/adminApi";

export interface BloodRequest {
  id: string | number;
  requesterUserId?: string;
  requesterName?: string;
  requesterEmail?: string;
  patient: string;
  hospital: string;
  bloodType: string;
  units: number;
  status: "Pending" | "Approved" | "Rejected";
  urgency: "Emergency" | "Urgent" | "Normal";
  date: string;
  quantity?: number;
  phone: string;
  reason?: string;
  source?: string;
}

const statuses = ["Pending", "Approved", "Rejected"];
const urgencies = ["Emergency", "Urgent", "Normal"];
const bloodTypes = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

const normalizeRequestStatus = (status: string): "Pending" | "Approved" | "Rejected" => {
  const normalized = status.toLowerCase();
  if (normalized === "approved" || normalized === "fulfilled") return "Approved";
  if (normalized === "rejected" || normalized === "cancelled") return "Rejected";
  return "Pending";
};

const normalizeUrgency = (urgency: string): "Emergency" | "Urgent" | "Normal" => {
  const normalized = urgency.toLowerCase();
  if (normalized === "critical" || normalized === "emergency") return "Emergency";
  if (normalized === "high" || normalized === "urgent") return "Urgent";
  return "Normal";
};

export default function RequestsPage() {
  const { data: requestsData = { requests: [] } } = useGetAdminRequestsQuery({});
  const [createRequest, { isLoading: isCreatingRequest }] = useCreateAdminRequestMutation();
  const [updateRequest, { isLoading: isUpdatingRequest }] = useUpdateAdminRequestMutation();
  const [updateRequestStatus] = useUpdateAdminRequestStatusMutation();
  const [deleteRequest, { isLoading: isDeletingRequest }] = useDeleteAdminRequestMutation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedUrgency, setSelectedUrgency] = useState("All");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewingRequest, setViewingRequest] = useState<BloodRequest | null>(null);
  const [editingRequest, setEditingRequest] = useState<BloodRequest | null>(null);
  const [newRequest, setNewRequest] = useState<Partial<BloodRequest>>({
    patient: "",
    hospital: "",
    bloodType: "A+",
    units: 2,
    status: "Pending",
    urgency: "Normal",
    phone: "",
    reason: "",
  });

  // Transform API data
  const requests = useMemo<BloodRequest[]>(() => {
    return (requestsData.requests || []).map((req: any) => ({
      id: req.id || req._id,
      requesterUserId: req.requesterUserId,
      requesterName: req.requesterName,
      requesterEmail: req.requesterEmail,
      hospital: req.hospital || "Unknown Hospital",
      bloodType: req.bloodType || req.type || "N/A",
      units: Number(req.quantity ?? req.units ?? 0),
      status: normalizeRequestStatus(req.status ?? "pending"),
      urgency: normalizeUrgency(req.urgency ?? "normal"),
      date: req.createdAt || req.date || new Date().toISOString(),
      patient: req.patient || req.requestedBy || req.hospital || "Unknown",
      phone: req.phone || req.contact || "N/A",
      reason: req.reason,
      source: req.source,
    }));
  }, [requestsData]);

  const statusOptions = useMemo(
    () => Array.from(new Set(requests.map((req) => req.status))),
    [requests],
  );

  const urgencyOptions = useMemo(
    () => Array.from(new Set(requests.map((req) => req.urgency))),
    [requests],
  );

  const filteredRequests = requests.filter((req) => {
    const matchesSearch = (req.patient?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false) ||
                          req.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "All" || req.status === selectedStatus;
    const matchesUrgency = selectedUrgency === "All" || req.urgency === selectedUrgency;
    return matchesSearch && matchesStatus && matchesUrgency;
  });

  const handleAddRequest = async () => {
    if (!newRequest.patient || !newRequest.hospital || !newRequest.bloodType || !newRequest.units) {
      toast.error("Please fill in patient, hospital, blood type, and units.");
      return;
    }

    try {
      await createRequest({
        patient: newRequest.patient,
        hospital: newRequest.hospital,
        bloodType: newRequest.bloodType,
        quantity: Number(newRequest.units),
        urgency: newRequest.urgency || "Normal",
        phone: newRequest.phone,
        reason: newRequest.reason,
      }).unwrap();

      toast.success("Request created successfully.");
      setIsAddModalOpen(false);
      setNewRequest({
        patient: "",
        hospital: "",
        bloodType: "A+",
        units: 2,
        status: "Pending",
        urgency: "Normal",
        phone: "",
        reason: "",
      });
    } catch {
      toast.error("Failed to create request.");
    }
  };

  const handleEditRequest = async () => {
    if (editingRequest) {
      try {
        await updateRequest({
          id: String(editingRequest.id),
          patient: editingRequest.patient,
          hospital: editingRequest.hospital,
          bloodType: editingRequest.bloodType,
          quantity: Number(editingRequest.units),
          urgency: editingRequest.urgency,
          phone: editingRequest.phone,
          reason: editingRequest.reason,
        }).unwrap();

        toast.success("Request updated successfully.");
        setEditingRequest(null);
      } catch {
        toast.error("Failed to update request.");
      }
    }
  };

  const handleStatusChange = async (id: string | number, newStatus: "Pending" | "Approved" | "Rejected") => {
    try {
      await updateRequestStatus({ id: String(id), status: newStatus }).unwrap();
      toast.success(`Request marked as ${newStatus}.`);
    } catch {
      toast.error("Failed to update request status.");
    }
  };

  const handleDeleteRequest = (id: string | number) => {
    toast("Are you sure you want to delete this blood request?", {
      action: {
        label: "Delete",
        onClick: async () => {
          try {
            await deleteRequest(String(id)).unwrap();
            toast.success("Request deleted successfully.");
          } catch {
            toast.error("Failed to delete request.");
          }
        },
      },
    });
  };

  return (
    <div className="space-y-6">
      <GlobalDashboardHeader 
        title="Blood Requests Management"
        description="Manage blood donation requests from hospitals"
        action={
          <button 
            onClick={() => setIsAddModalOpen(true)}
            disabled={isCreatingRequest || isUpdatingRequest || isDeletingRequest}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#9F0712] text-white rounded-xl font-medium hover:bg-[#8a0610] transition-colors cursor-pointer"
          >
            <Plus size={18} />
            New Request
          </button>
        }
      />

      <RequestStats requests={requests} />

      <RequestFilters 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        selectedUrgency={selectedUrgency}
        onUrgencyChange={setSelectedUrgency}
        statuses={statusOptions.length ? statusOptions : statuses}
        urgencies={urgencyOptions.length ? urgencyOptions : urgencies}
      />

      <RequestTable 
        requests={filteredRequests}
        onView={setViewingRequest}
        onEdit={setEditingRequest}
        onDelete={handleDeleteRequest}
        onStatusChange={handleStatusChange}
      />

      <RequestModals 
        isAddModalOpen={isAddModalOpen}
        onAddModalClose={() => setIsAddModalOpen(false)}
        editingRequest={editingRequest as any}
        onEditModalClose={() => setEditingRequest(null)}
        viewingRequest={viewingRequest as any}
        onViewModalClose={() => setViewingRequest(null)}
        newRequest={newRequest as any}
        onNewRequestChange={setNewRequest}
        onEditingRequestChange={setEditingRequest}
        onSubmitNew={handleAddRequest}
        onSubmitEdit={handleEditRequest}
        onStatusChange={handleStatusChange}
        bloodTypes={bloodTypes}
        urgencies={urgencies}
      />
    </div>
  );
}
