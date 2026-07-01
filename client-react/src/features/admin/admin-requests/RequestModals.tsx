"use client";

import { User, MapPin, Phone, Calendar, Check, X, BadgeInfo, Hospital, ClipboardList } from "lucide-react";
import GlobalModal from "@/components/common/dashboard/GlobalModal";

interface BloodRequest {
  id: string | number;
  patient: string;
  hospital: string;
  bloodType: string;
  units: number;
  status: "Pending" | "Approved" | "Rejected";
  urgency: "Emergency" | "Urgent" | "Normal";
  date: string;
  phone: string;
  reason?: string;
}

interface RequestModalsProps {
  isAddModalOpen: boolean;
  onAddModalClose: () => void;
  editingRequest: BloodRequest | null;
  onEditModalClose: () => void;
  viewingRequest: BloodRequest | null;
  onViewModalClose: () => void;
  newRequest: Partial<BloodRequest>;
  onNewRequestChange: (req: Partial<BloodRequest>) => void;
  onEditingRequestChange: (req: BloodRequest) => void;
  onSubmitNew: () => void;
  onSubmitEdit: () => void;
  onStatusChange: (id: string | number, status: "Pending" | "Approved" | "Rejected") => void;
  bloodTypes: string[];
  urgencies: string[];
}

const formatDate = (value?: string) => {
  if (!value) return "Not available";

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
};

export default function RequestModals({
  isAddModalOpen,
  onAddModalClose,
  editingRequest,
  onEditModalClose,
  viewingRequest,
  onViewModalClose,
  newRequest,
  onNewRequestChange,
  onEditingRequestChange,
  onSubmitNew,
  onSubmitEdit,
  onStatusChange,
  bloodTypes,
  urgencies,
}: RequestModalsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending": return "bg-yellow-100 text-yellow-700";
      case "Approved": return "bg-green-100 text-green-700";
      case "Rejected": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <>
      <GlobalModal
        isOpen={isAddModalOpen || !!editingRequest}
        onClose={() => {
          onAddModalClose();
          onEditModalClose();
        }}
        title={editingRequest ? "Edit Request" : "New Blood Request"}
        description={editingRequest ? "Update request details" : "Create a new emergency or normal blood request"}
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
              onClick={() => editingRequest ? onSubmitEdit() : onSubmitNew()}
              className="px-5 py-1.5 bg-[#9F0712] text-white rounded-xl font-medium hover:bg-[#8a0610] transition-colors cursor-pointer text-sm"
            >
              {editingRequest ? "Update Request" : "Create Request"}
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Patient Name</label>
            <input
              type="text"
              value={editingRequest ? editingRequest.patient : newRequest.patient}
              onChange={(e) => editingRequest 
                ? onEditingRequestChange({...editingRequest, patient: e.target.value})
                : onNewRequestChange({...newRequest, patient: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
              placeholder="Patient name"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Hospital</label>
            <input
              type="text"
              value={editingRequest ? editingRequest.hospital : newRequest.hospital}
              onChange={(e) => editingRequest 
                ? onEditingRequestChange({...editingRequest, hospital: e.target.value})
                : onNewRequestChange({...newRequest, hospital: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
              placeholder="Hospital name"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Phone</label>
            <input
              type="tel"
              value={editingRequest ? editingRequest.phone : newRequest.phone}
              onChange={(e) => editingRequest 
                ? onEditingRequestChange({...editingRequest, phone: e.target.value})
                : onNewRequestChange({...newRequest, phone: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
              placeholder="+92 300 0000000"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Blood Type</label>
            <select
              value={editingRequest ? editingRequest.bloodType : newRequest.bloodType}
              onChange={(e) => editingRequest 
                ? onEditingRequestChange({...editingRequest, bloodType: e.target.value})
                : onNewRequestChange({...newRequest, bloodType: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all appearance-none bg-white"
            >
              {bloodTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Units Needed</label>
            <input
              type="number"
              value={editingRequest ? editingRequest.units : newRequest.units}
              onChange={(e) => editingRequest 
                ? onEditingRequestChange({...editingRequest, units: parseInt(e.target.value)})
                : onNewRequestChange({...newRequest, units: parseInt(e.target.value)})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
              min="1"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Urgency</label>
            <select
              value={editingRequest ? editingRequest.urgency : newRequest.urgency}
              onChange={(e) => editingRequest 
                ? onEditingRequestChange({...editingRequest, urgency: e.target.value as "Emergency" | "Urgent" | "Normal"})
                : onNewRequestChange({...newRequest, urgency: e.target.value as "Emergency" | "Urgent" | "Normal"})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all appearance-none bg-white"
            >
              {urgencies.map(u => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Reason / Notes</label>
            <textarea
              value={editingRequest ? editingRequest.reason : newRequest.reason}
              onChange={(e) => editingRequest 
                ? onEditingRequestChange({...editingRequest, reason: e.target.value})
                : onNewRequestChange({...newRequest, reason: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] h-20 resize-none text-sm transition-all"
              placeholder="e.g. Emergency surgery"
            />
          </div>
        </div>
      </GlobalModal>

      {/* View Request Modal */}
      <GlobalModal
        isOpen={!!viewingRequest}
        onClose={onViewModalClose}
        title="Request Overview"
        description={viewingRequest ? `ID: #${viewingRequest.id}` : ""}
        maxWidth="max-w-2xl"
      >
        {viewingRequest && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50 via-white to-rose-50 p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#9F0712] shadow-sm border border-red-100">
                    <User size={32} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black mb-1">Requested For</p>
                    <h3 className="mt-0 text-2xl font-black text-[#9F0712]">{viewingRequest.patient}</h3>
                    <p className="text-sm text-gray-500 font-medium">{viewingRequest.hospital}</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-red-100 px-4 py-3 text-center min-w-[180px]">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black">Request Source</p>
                  <p className="text-sm font-bold text-[#1D3557] mt-1">Admin request queue</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: "Blood Type", value: viewingRequest.bloodType, icon: BadgeInfo },
                { label: "Units Needed", value: String(viewingRequest.units), icon: ClipboardList },
                { label: "Urgency", value: viewingRequest.urgency, icon: BadgeInfo },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-gray-100 bg-white p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-[#9F0712] shadow-sm shrink-0">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black">{item.label}</p>
                    <p className="text-sm font-bold text-[#1D3557]">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: Hospital, val: viewingRequest.hospital, label: "Hospital" },
                { icon: Phone, val: viewingRequest.phone, label: "Contact" },
                { icon: Calendar, val: formatDate(viewingRequest.date), label: "Request Date" },
                { icon: MapPin, val: viewingRequest.status, label: "Status" }
              ].map((item, i) => (
                <div key={i} className="rounded-2xl border border-gray-100 bg-gray-50 p-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#9F0712] shadow-sm">
                    <item.icon size={16} />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase font-bold text-gray-400 leading-none mb-1">{item.label}</p>
                    <p className="text-xs font-bold text-[#1D3557]">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>

            {viewingRequest.reason && (
              <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest mb-1.5">Reason / Notes</p>
                <p className="text-xs text-gray-700 leading-relaxed">{viewingRequest.reason}</p>
              </div>
            )}

            <div className="rounded-2xl border border-gray-100 bg-white p-4">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Context</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600">
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-black text-gray-400">Requested for</p>
                  <p className="font-semibold text-[#1D3557]">{viewingRequest.patient}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-black text-gray-400">Managed by</p>
                  <p className="font-semibold text-[#1D3557]">Admin request desk</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              {viewingRequest.status === "Pending" ? (
                <>
                  <button
                    onClick={() => onStatusChange(viewingRequest.id, "Approved")}
                    className="flex-1 py-3 bg-green-600 text-white rounded-xl font-bold text-sm hover:bg-green-700 transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-green-100"
                  >
                    <Check size={18} />
                    Approve
                  </button>
                  <button
                    onClick={() => onStatusChange(viewingRequest.id, "Rejected")}
                    className="flex-1 py-3 bg-[#9F0712] text-white rounded-xl font-bold text-sm hover:bg-[#8a0610] transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-red-100"
                  >
                    <X size={18} />
                    Reject
                  </button>
                </>
              ) : (
                <div className={`w-full py-3 rounded-xl font-bold text-sm text-center ${getStatusColor(viewingRequest.status)}`}>
                  Request {viewingRequest.status}
                </div>
              )}
            </div>
          </div>
        )}
      </GlobalModal>
    </>
  );
}
