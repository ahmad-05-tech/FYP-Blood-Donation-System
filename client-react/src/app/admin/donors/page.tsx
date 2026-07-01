"use client";

import { useState, useMemo } from "react";
import { UserPlus } from "lucide-react";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import { toast } from "sonner";
import DonorStats from "@/features/admin/admin-donors/DonorStats";
import DonorFilters from "@/features/admin/admin-donors/DonorFilters";
import DonorTable from "@/features/admin/admin-donors/DonorTable";
import DonorModals from "@/features/admin/admin-donors/DonorModals";
import {
  useCreateAdminDonorMutation,
  useDeleteAdminDonorMutation,
  useGetAdminDonorsQuery,
  useToggleAdminDonorStatusMutation,
  useUpdateAdminDonorMutation,
} from "@/store/features/admin/adminApi";

export interface Donor {
  id: string | number;
  userId?: string;
  name: string;
  email: string;
  phone: string;
  bloodType: string;
  status: "Active" | "Inactive";
  lastDonation?: string;
  totalDonations?: number;
  address?: string;
  city?: string;
  registrationDate?: string;
  _id?: string;
  image?: string;
  donationType?: string;
  rating?: number;
  age?: number;
  gender?: string;
  weight?: string;
  height?: string;
  bmi?: number;
  medicalConditions?: string;
  allergies?: string;
  availability?: boolean;
  serviceFee?: number;
}

const bloodTypes = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const statuses = ["Active", "Inactive"];

export default function DonorsPage() {
  const { data: adminDonorsData } = useGetAdminDonorsQuery({});
  const [createDonor] = useCreateAdminDonorMutation();
  const [updateDonor] = useUpdateAdminDonorMutation();
  const [toggleDonorStatus] = useToggleAdminDonorStatusMutation();
  const [deleteDonor] = useDeleteAdminDonorMutation();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBloodType, setSelectedBloodType] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewingDonor, setViewingDonor] = useState<Donor | null>(null);
  const [editingDonor, setEditingDonor] = useState<Donor | null>(null);
  const [newDonor, setNewDonor] = useState<Partial<Donor>>({
    name: "",
    email: "",
    phone: "",
    bloodType: "A+",
    status: "Active",
    city: "",
  });

  // Convert API response to internal Donor format with default fallbacks
  const transformedDonors = useMemo(() => {
    const apiDonors = adminDonorsData?.donors ?? [];
    return apiDonors.map((apiDonor: any, index: number) => ({
      id: apiDonor._id || apiDonor.userId || index,
      _id: apiDonor._id,
      userId: apiDonor.userId,
      name: apiDonor.name,
      email: apiDonor.email,
      phone: apiDonor.phone,
      bloodType: apiDonor.bloodType || apiDonor.bloodGroup,
      status: (apiDonor.status || "Active") as "Active" | "Inactive",
      lastDonation: apiDonor.lastDonation,
      totalDonations: Number(apiDonor.totalDonations ?? 0),
      address: apiDonor.address,
      city: apiDonor.city,
      registrationDate: apiDonor.registrationDate,
      image: apiDonor.image,
      donationType: apiDonor.donationType,
      rating: apiDonor.rating,
      age: apiDonor.age,
      gender: apiDonor.gender,
      weight: apiDonor.weight,
      height: apiDonor.height,
      bmi: apiDonor.bmi,
      medicalConditions: apiDonor.medicalConditions,
      allergies: apiDonor.allergies,
      availability: apiDonor.availability,
      serviceFee: apiDonor.serviceFee,
    }));
  }, [adminDonorsData]);

  const filteredDonors = transformedDonors.filter((donor) => {
    const matchesSearch = donor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          donor.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBloodType = selectedBloodType === "All" || donor.bloodType === selectedBloodType;
    const matchesStatus = selectedStatus === "All" || donor.status === selectedStatus;
    return matchesSearch && matchesBloodType && matchesStatus;
  });

  const handleAddDonor = async () => {
    if (newDonor.name && newDonor.email && newDonor.phone) {
      try {
        await createDonor({
          name: newDonor.name,
          email: newDonor.email,
          phone: newDonor.phone,
          bloodType: newDonor.bloodType || "A+",
          city: newDonor.city,
          address: newDonor.city,
        }).unwrap();
        setNewDonor({ name: "", email: "", phone: "", bloodType: "A+", city: "" });
        toast.success("Donor added successfully.");
      } catch {
        toast.error("Failed to add donor.");
      }
    } else {
      toast.error("Please fill in all required fields");
    }
  };

  const handleDeleteDonor = (id: string | number) => {
    toast("Are you sure you want to delete this donor?", {
      action: {
        label: "Delete",
        onClick: async () => {
          try {
            await deleteDonor(String(id)).unwrap();
            toast.success("Donor deleted successfully.");
          } catch {
            toast.error("Failed to delete donor.");
          }
        },
      },
    });
  };

  const handleStatusChange = async (id: string | number) => {
    try {
      await toggleDonorStatus(String(id)).unwrap();
      toast.success("Donor status updated.");
    } catch {
      toast.error("Failed to update donor status.");
    }
  };

  const handleEditDonor = async () => {
    if (editingDonor) {
      try {
        await updateDonor({
          id: String(editingDonor.id),
          name: editingDonor.name,
          email: editingDonor.email,
          phone: editingDonor.phone,
          bloodType: editingDonor.bloodType,
          city: editingDonor.city,
          address: editingDonor.address,
          status: editingDonor.status,
        }).unwrap();

        toast.success("Donor updated successfully.");
        setEditingDonor(null);
      } catch {
        toast.error("Failed to update donor.");
      }
    }
  };

  return (
    <div className="space-y-6">
      <GlobalDashboardHeader 
        title="Donors Management"
        description="Manage and view all registered blood donors"
        action={
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#9F0712] text-white rounded-xl font-medium hover:bg-[#9F0712]/90 transition-colors cursor-pointer"
          >
            <UserPlus size={18} />
            Add Donor
          </button>
        }
      />

      <DonorStats donors={transformedDonors as any} />

      <DonorFilters 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedBloodType={selectedBloodType}
        onBloodTypeChange={setSelectedBloodType}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        bloodTypes={bloodTypes}
        statuses={statuses}
      />

      <DonorTable 
        donors={filteredDonors as any}
        onView={setViewingDonor}
        onEdit={setEditingDonor}
        onDelete={handleDeleteDonor}
        onStatusChange={handleStatusChange}
      />

      <DonorModals 
        isAddModalOpen={isAddModalOpen}
        onAddModalClose={() => setIsAddModalOpen(false)}
        editingDonor={editingDonor as any}
        onEditModalClose={() => setEditingDonor(null)}
        viewingDonor={viewingDonor as any}
        onViewModalClose={() => setViewingDonor(null)}
        newDonor={newDonor as any}
        onNewDonorChange={setNewDonor}
        onEditingDonorChange={setEditingDonor}
        onSubmitNew={handleAddDonor}
        onSubmitEdit={handleEditDonor}
        bloodTypes={bloodTypes}
      />
    </div>
  );
}
