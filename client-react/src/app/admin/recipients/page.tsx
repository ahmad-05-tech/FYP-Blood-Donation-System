"use client";

import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import { toast } from "sonner";
import RecipientStats from "@/features/admin/admin-recipients/RecipientStats";
import RecipientFilters from "@/features/admin/admin-recipients/RecipientFilters";
import RecipientTable from "@/features/admin/admin-recipients/RecipientTable";
import RecipientModals from "@/features/admin/admin-recipients/RecipientModals";
import {
  useCreateAdminRecipientMutation,
  useDeleteAdminRecipientMutation,
  useGetAdminRecipientsQuery,
  useToggleAdminRecipientStatusMutation,
  useUpdateAdminRecipientMutation,
} from "@/store/features/admin/adminApi";

export interface Recipient {
  id: string | number;
  name: string;
  age?: number;
  gender?: string;
  bloodType?: string;
  hospital: string;
  city?: string;
  phone?: string;
  status: "Active" | "Inactive";
  lastReceived?: string;
  requestDate?: string;
}

const bloodTypes = ["All", "A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const statuses = ["All", "Active", "Inactive"];

export default function RecipientsPage() {
  const { data: recipientsData = { recipients: [] } } = useGetAdminRecipientsQuery({});
  const [createRecipient] = useCreateAdminRecipientMutation();
  const [updateRecipient] = useUpdateAdminRecipientMutation();
  const [toggleRecipientStatus] = useToggleAdminRecipientStatusMutation();
  const [deleteRecipient] = useDeleteAdminRecipientMutation();

  const transformedRecipients = useMemo(() => {
    if (!recipientsData?.recipients || recipientsData.recipients.length === 0) {
      return [];
    }
    return recipientsData.recipients.map((r: any) => ({
      id: r.id,
      name: r.name,
      age: r.age,
      gender: r.gender,
      bloodType: r.bloodType,
      hospital: r.hospital,
      city: r.city,
      phone: r.phone,
      status: r.status,
      lastReceived: r.requestDate,
      requestDate: r.requestDate,
    }));
  }, [recipientsData]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBloodType, setSelectedBloodType] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewingRecipient, setViewingRecipient] = useState<Recipient | null>(null);
  const [editingRecipient, setEditingRecipient] = useState<Recipient | null>(null);
  const [newRecipient, setNewRecipient] = useState<Partial<Recipient>>({
    name: "",
    age: 30,
    gender: "Male",
    bloodType: "A+",
    hospital: "",
    city: "",
    phone: "",
    status: "Active",
  });

  const filteredRecipients = transformedRecipients.filter((recipient) => {
    const matchesSearch = recipient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          recipient.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBloodType = selectedBloodType === "All" || recipient.bloodType === selectedBloodType;
    const matchesStatus = selectedStatus === "All" || recipient.status === selectedStatus;
    return matchesSearch && matchesBloodType && matchesStatus;
  }) as any;

  const handleAddRecipient = async () => {
    if (!newRecipient.name || !newRecipient.hospital || !newRecipient.bloodType) {
      toast.error("Please provide name, hospital and blood type.");
      return;
    }

    try {
      await createRecipient({
        name: newRecipient.name,
        age: newRecipient.age,
        gender: newRecipient.gender,
        bloodType: newRecipient.bloodType,
        hospital: newRecipient.hospital,
        city: newRecipient.city,
        phone: newRecipient.phone,
        status: newRecipient.status,
      }).unwrap();

      toast.success("Recipient added successfully.");
      setIsAddModalOpen(false);
    } catch {
      toast.error("Failed to add recipient.");
    }
  };

  const handleEditRecipient = async () => {
    if (editingRecipient) {
      try {
        await updateRecipient({
          id: String(editingRecipient.id),
          name: editingRecipient.name,
          age: editingRecipient.age,
          gender: editingRecipient.gender,
          bloodType: editingRecipient.bloodType,
          hospital: editingRecipient.hospital,
          city: editingRecipient.city,
          phone: editingRecipient.phone,
          status: editingRecipient.status,
        }).unwrap();

        toast.success("Recipient updated successfully.");
        setEditingRecipient(null);
      } catch {
        toast.error("Failed to update recipient.");
      }
    }
  };

  const handleDeleteRecipient = (id: string | number) => {
    toast("Are you sure you want to delete this recipient?", {
      action: {
        label: "Delete",
        onClick: async () => {
          try {
            await deleteRecipient(String(id)).unwrap();
            toast.success("Recipient deleted successfully.");
          } catch {
            toast.error("Failed to delete recipient.");
          }
        },
      },
    });
  };

  const handleStatusToggle = async (id: string | number) => {
    try {
      await toggleRecipientStatus(String(id)).unwrap();
      toast.success("Recipient status updated.");
    } catch {
      toast.error("Failed to update recipient status.");
    }
  };

  return (
    <div className="space-y-6">
      <GlobalDashboardHeader 
        title="Recipients Management"
        description="Manage blood recipients and transfusion records"
        action={
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#9F0712] text-white rounded-xl font-medium hover:bg-[#9F0712]/90 transition-colors cursor-pointer"
          >
            <Plus size={18} />
            Add Recipient
          </button>
        }
      />

      <RecipientStats recipients={transformedRecipients as any} />

      <RecipientFilters 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedBloodType={selectedBloodType}
        onBloodTypeChange={setSelectedBloodType}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        bloodTypes={bloodTypes}
        statuses={statuses}
      />

      <RecipientTable 
        recipients={filteredRecipients}
        onView={setViewingRecipient}
        onEdit={setEditingRecipient}
        onDelete={handleDeleteRecipient}
        onStatusToggle={handleStatusToggle}
      />

      <RecipientModals 
        isAddModalOpen={isAddModalOpen}
        onAddModalClose={() => setIsAddModalOpen(false)}
        editingRecipient={editingRecipient as any}
        onEditModalClose={() => setEditingRecipient(null)}
        viewingRecipient={viewingRecipient as any}
        onViewModalClose={() => setViewingRecipient(null)}
        newRecipient={newRecipient as any}
        onNewRecipientChange={setNewRecipient}
        onEditingRecipientChange={setEditingRecipient}
        onSubmitNew={handleAddRecipient}
        onSubmitEdit={handleEditRecipient}
        bloodTypes={bloodTypes}
      />
    </div>
  );
}
