"use client";

import { Clock, Users, Droplet } from "lucide-react";
import GlobalModal from "@/components/common/dashboard/GlobalModal";

interface Campaign {
  id: string | number;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  description: string;
  status: "Upcoming" | "Live" | "Completed";
  targetUnits: number;
  collectedUnits: number;
  registeredDonors: number;
}

interface CampaignModalsProps {
  isAddModalOpen: boolean;
  onAddModalClose: () => void;

  viewingCampaign: Campaign | null;
  onViewModalClose: () => void;

  editingCampaign: Campaign | null;
  onEditModalClose: () => void;

  newCampaign: Campaign;

  onNewCampaignChange: (campaign: Campaign) => void;
  onEditingCampaignChange: (campaign: Campaign) => void;

  onSubmitNew: () => void;
  onSubmitEdit: () => void;
}

export default function CampaignModals({
  isAddModalOpen,
  onAddModalClose,
  viewingCampaign,
  onViewModalClose,
  editingCampaign,
  onEditModalClose,
  newCampaign,
  onNewCampaignChange,
  onEditingCampaignChange,
  onSubmitNew,
  onSubmitEdit,
}: CampaignModalsProps) {
  const getStatusColor = (status: Campaign["status"]) => {
    switch (status) {
      case "Upcoming":
        return "bg-blue-100 text-blue-700";
      case "Live":
        return "bg-green-100 text-green-700 animate-pulse";
      case "Completed":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <>
      <GlobalModal
        isOpen={isAddModalOpen || !!editingCampaign}
        onClose={() => {
          onAddModalClose();
          onEditModalClose();
        }}
        title={editingCampaign ? "Edit Drive" : "Schedule New Drive"}
        description={
          editingCampaign
            ? "Update drive details"
            : "Plan a new blood donation campaign"
        }
        footer={
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => {
                onAddModalClose();
                onEditModalClose();
              }}
              className="px-5 py-1.5 border border-gray-200 text-gray-600 rounded-lg hover:bg-white transition-colors cursor-pointer text-sm font-medium"
            >
              Cancel
            </button>

            <button
              onClick={() =>
                editingCampaign ? onSubmitEdit() : onSubmitNew()
              }
              className="px-5 py-1.5 bg-[#9F0712] text-white rounded-xl font-medium hover:bg-[#8a0610] transition-colors cursor-pointer text-sm"
            >
              {editingCampaign ? "Update Drive" : "Schedule Drive"}
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">
              Campaign Title
            </label>

            <input
              type="text"
              value={
                editingCampaign
                  ? editingCampaign.title
                  : newCampaign.title
              }
              onChange={(e) =>
                editingCampaign
                  ? onEditingCampaignChange({
                      ...editingCampaign,
                      title: e.target.value,
                    })
                  : onNewCampaignChange({
                      ...newCampaign,
                      title: e.target.value,
                    })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm"
            />
          </div>

          <div className="col-span-2">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">
              Location
            </label>

            <input
              type="text"
              value={
                editingCampaign
                  ? editingCampaign.location
                  : newCampaign.location
              }
              onChange={(e) =>
                editingCampaign
                  ? onEditingCampaignChange({
                      ...editingCampaign,
                      location: e.target.value,
                    })
                  : onNewCampaignChange({
                      ...newCampaign,
                      location: e.target.value,
                    })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">
              Date
            </label>

            <input
              type="date"
              value={
                editingCampaign
                  ? editingCampaign.date
                  : newCampaign.date
              }
              onChange={(e) =>
                editingCampaign
                  ? onEditingCampaignChange({
                      ...editingCampaign,
                      date: e.target.value,
                    })
                  : onNewCampaignChange({
                      ...newCampaign,
                      date: e.target.value,
                    })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">
              Target Units
            </label>

            <input
              type="number"
              value={
                editingCampaign
                  ? editingCampaign.targetUnits
                  : newCampaign.targetUnits
              }
              onChange={(e) =>
                editingCampaign
                  ? onEditingCampaignChange({
                      ...editingCampaign,
                      targetUnits: Number(e.target.value),
                    })
                  : onNewCampaignChange({
                      ...newCampaign,
                      targetUnits: Number(e.target.value),
                    })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm"
            />
          </div>

          <div className="col-span-2">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">
              Description
            </label>

            <textarea
              value={
                editingCampaign
                  ? editingCampaign.description
                  : newCampaign.description
              }
              onChange={(e) =>
                editingCampaign
                  ? onEditingCampaignChange({
                      ...editingCampaign,
                      description: e.target.value,
                    })
                  : onNewCampaignChange({
                      ...newCampaign,
                      description: e.target.value,
                    })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] h-20 resize-none text-sm"
            />
          </div>
        </div>
      </GlobalModal>

      <GlobalModal
        isOpen={!!viewingCampaign}
        onClose={onViewModalClose}
        title="Drive Management"
        description={
          viewingCampaign ? `ID: #${viewingCampaign.id}` : ""
        }
        maxWidth="max-w-md"
      >
        {viewingCampaign && (
          <div className="space-y-6">
            <div className="text-center">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${getStatusColor(
                  viewingCampaign.status
                )}`}
              >
                {viewingCampaign.status}
              </span>

              <h3 className="text-xl font-bold text-[#9F0712] mt-3">
                {viewingCampaign.title}
              </h3>

              <p className="text-sm text-gray-500">
                {viewingCampaign.location}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-red-50 rounded-2xl border border-red-100 text-center">
                <p className="text-[10px] uppercase tracking-widest text-[#9F0712] font-black mb-1">
                  Collected
                </p>

                <div className="flex items-center justify-center gap-1 text-2xl font-black text-[#9F0712]">
                  <Droplet size={20} />
                  {viewingCampaign.collectedUnits}
                </div>
              </div>

              <div className="p-3 bg-red-50 rounded-2xl border border-red-100 text-center">
                <p className="text-[10px] uppercase tracking-widest text-red-400 font-black mb-1">
                  Target
                </p>

                <p className="text-2xl font-black text-[#9F0712]">
                  {viewingCampaign.targetUnits}
                </p>
              </div>
            </div>

            <div className="space-y-3 bg-gray-50 p-4 rounded-2xl">
              {[
                {
                  icon: Clock,
                  val: `${viewingCampaign.date} • ${viewingCampaign.startTime}-${viewingCampaign.endTime}`,
                  label: "Time & Date",
                },
                {
                  icon: Users,
                  val: `${viewingCampaign.registeredDonors} Donors Registered`,
                  label: "Participation",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#9F0712]">
                    <item.icon size={16} />
                  </div>

                  <div>
                    <p className="text-[9px] uppercase font-bold text-gray-400">
                      {item.label}
                    </p>

                    <p className="text-xs font-bold text-[#9F0712]">
                      {item.val}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {viewingCampaign.description && (
              <div className="p-4 bg-red-50/30 rounded-2xl border border-red-100">
                <p className="text-[9px] font-black text-[#9F0712] uppercase tracking-widest mb-1">
                  Description
                </p>

                <p className="text-xs text-gray-700 italic">
                  "{viewingCampaign.description}"
                </p>
              </div>
            )}

            <button
              onClick={onViewModalClose}
              className="w-full py-3 bg-[#9F0712] text-white rounded-xl font-bold text-sm"
            >
              Close Manager
            </button>
          </div>
        )}
      </GlobalModal>
    </>
  );
}