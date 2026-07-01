"use client";

import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import { toast } from "sonner";
import CampaignStats from "@/features/admin/admin-campaigns/CampaignStats";
import CampaignCard from "@/features/admin/admin-campaigns/CampaignCard";
import CampaignModals from "@/features/admin/admin-campaigns/CampaignModals";
import {
  useCreateAdminCampaignMutation,
  useDeleteAdminCampaignMutation,
  useGetAdminCampaignsQuery,
  useUpdateAdminCampaignMutation,
} from "@/store/features/admin/adminApi";

interface Campaign {
  id: string;
  title: string;
  location: string;
  date: string;
  startTime?: string;
  endTime?: string;
  status: "Upcoming" | "Live" | "Completed";
  targetUnits: number;
  collectedUnits: number;
  registeredDonors: number;
  description: string;
}

const mapStatusForUi = (status: string): Campaign["status"] => {
  if (status === "Active") return "Live";
  if (status === "Completed") return "Completed";
  return "Upcoming";
};

const mapStatusForApi = (
  status: Campaign["status"],
): "Active" | "Completed" | "Upcoming" => {
  if (status === "Live") return "Active";
  if (status === "Completed") return "Completed";
  return "Upcoming";
};

export default function CampaignsPage() {
  const { data: campaignsData = { campaigns: [] } } = useGetAdminCampaignsQuery({});
  const [createCampaign, { isLoading: isCreating }] = useCreateAdminCampaignMutation();
  const [updateCampaign, { isLoading: isUpdating }] = useUpdateAdminCampaignMutation();
  const [deleteCampaign, { isLoading: isDeleting }] = useDeleteAdminCampaignMutation();

  const transformedCampaigns = useMemo(() => {
    if (!campaignsData?.campaigns || campaignsData.campaigns.length === 0) {
      return [] as Campaign[];
    }
    return campaignsData.campaigns.map((c: any) => ({
      id: String(c.id),
      title: c.name || "Untitled Campaign",
      location: c.location || "N/A",
      date: c.startDate || new Date().toISOString().slice(0, 10),
      startTime: c.startTime || "09:00",
      endTime: c.endTime || "17:00",
      status: mapStatusForUi(c.status),
      targetUnits: c.targetCount || 0,
      collectedUnits: 0,
      registeredDonors: c.participantsCount || 0,
      description: c.description || "",
    }));
  }, [campaignsData]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewingCampaign, setViewingCampaign] = useState<Campaign | null>(null);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [newCampaign, setNewCampaign] = useState<Partial<Campaign>>({
    title: "",
    location: "",
    date: "",
    startTime: "09:00",
    endTime: "17:00",
    status: "Upcoming",
    targetUnits: 50,
    description: "",
  });

  const handleAddCampaign = async () => {
    if (!newCampaign.title || !newCampaign.date) {
      toast.error("Title and date are required");
      return;
    }

    try {
      await createCampaign({
        name: newCampaign.title,
        description: newCampaign.description || "",
        location: newCampaign.location || "N/A",
        startDate: newCampaign.date,
        endDate: newCampaign.date,
        status: mapStatusForApi(newCampaign.status || "Upcoming"),
        targetCount: Number(newCampaign.targetUnits || 0),
      }).unwrap();

      setIsAddModalOpen(false);
      setNewCampaign({
        title: "",
        location: "",
        date: "",
        startTime: "09:00",
        endTime: "17:00",
        status: "Upcoming",
        targetUnits: 50,
        description: "",
      });
      toast.success("Campaign created successfully");
    } catch {
      toast.error("Failed to create campaign");
    }
  };

  const handleEditCampaign = async () => {
    if (editingCampaign) {
      try {
        await updateCampaign({
          id: editingCampaign.id,
          name: editingCampaign.title,
          description: editingCampaign.description,
          location: editingCampaign.location,
          startDate: editingCampaign.date,
          endDate: editingCampaign.date,
          status: mapStatusForApi(editingCampaign.status),
          targetCount: Number(editingCampaign.targetUnits || 0),
          participantsCount: Number(editingCampaign.registeredDonors || 0),
        }).unwrap();
        setEditingCampaign(null);
        toast.success("Campaign updated successfully");
      } catch {
        toast.error("Failed to update campaign");
      }
    }
  };

  const handleDeleteCampaign = (id: string | number) => {
    toast("Are you sure you want to delete this campaign?", {
      action: {
        label: "Delete",
        onClick: async () => {
          try {
            await deleteCampaign(String(id)).unwrap();
            toast.success("Campaign deleted successfully");
          } catch {
            toast.error("Failed to delete campaign");
          }
        },
      },
    });
  };

  return (
    <div className="space-y-6">
      <GlobalDashboardHeader 
        title="Campaigns Management"
        description="Organize and track blood donation drives"
        action={
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#9F0712] text-white rounded-xl font-medium hover:bg-[#8a0610] transition-colors cursor-pointer"
          >
            <Plus size={18} />
            Schedule Drive
          </button>
        }
      />

      <CampaignStats campaigns={transformedCampaigns as any} />
      {transformedCampaigns.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
          No campaigns yet. Click "Schedule Drive" to create the first campaign.
        </div>
      )}

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {transformedCampaigns.map((campaign) => (
          <CampaignCard 
            key={campaign.id} 
            campaign={campaign as any}
            onEdit={(nextCampaign) => setEditingCampaign(nextCampaign as Campaign)}
            onDelete={handleDeleteCampaign}
            onView={(nextCampaign) => setViewingCampaign(nextCampaign as Campaign)}
          />
        ))}
      </div>

      <CampaignModals 
        isAddModalOpen={isAddModalOpen}
        onAddModalClose={() => setIsAddModalOpen(false)}
        viewingCampaign={viewingCampaign as any}
        onViewModalClose={() => setViewingCampaign(null)}
        editingCampaign={editingCampaign as any}
        onEditModalClose={() => setEditingCampaign(null)}
        newCampaign={newCampaign as any}
        onNewCampaignChange={(campaign) => setNewCampaign(campaign as Partial<Campaign>)}
        onEditingCampaignChange={(campaign) => setEditingCampaign(campaign as Campaign)}
        onSubmitNew={isCreating || isDeleting || isUpdating ? () => undefined : handleAddCampaign}
        onSubmitEdit={isCreating || isDeleting || isUpdating ? () => undefined : handleEditCampaign}
      />
    </div>
  );
}
