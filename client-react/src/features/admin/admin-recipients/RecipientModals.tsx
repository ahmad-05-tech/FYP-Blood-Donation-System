"use client";

import { MapPin, Phone, Droplet } from "lucide-react";
import GlobalModal from "@/components/common/dashboard/GlobalModal";

interface Recipient {
  id: string | number;
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  hospital: string;
  city: string;
  phone: string;
  status: "Active" | "Inactive";
  lastReceived: string;
}

interface RecipientModalsProps {
  isAddModalOpen: boolean;
  onAddModalClose: () => void;
  editingRecipient: Recipient | null;
  onEditModalClose: () => void;
  viewingRecipient: Recipient | null;
  onViewModalClose: () => void;
  newRecipient: Partial<Recipient>;
  onNewRecipientChange: (recipient: Partial<Recipient>) => void;
  onEditingRecipientChange: (recipient: Recipient) => void;
  onSubmitNew: () => void;
  onSubmitEdit: () => void;
  bloodTypes: string[];
}

export default function RecipientModals({
  isAddModalOpen,
  onAddModalClose,
  editingRecipient,
  onEditModalClose,
  viewingRecipient,
  onViewModalClose,
  newRecipient,
  onNewRecipientChange,
  onEditingRecipientChange,
  onSubmitNew,
  onSubmitEdit,
  bloodTypes,
}: RecipientModalsProps) {
  return (
    <>
      <GlobalModal
        isOpen={isAddModalOpen || !!editingRecipient}
        onClose={() => {
          onAddModalClose();
          onEditModalClose();
        }}
        title={editingRecipient ? "Edit Recipient" : "Add New Recipient"}
        description={editingRecipient ? "Update recipient details" : "Register a new blood recipient"}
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
              onClick={() => editingRecipient ? onSubmitEdit() : onSubmitNew()}
              className="px-5 py-1.5 bg-[#9F0712] text-white rounded-xl font-medium hover:bg-[#8a0610] transition-colors cursor-pointer text-sm"
            >
              {editingRecipient ? "Update Recipient" : "Add Recipient"}
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Full Name</label>
            <input
              type="text"
              value={editingRecipient ? editingRecipient.name : newRecipient.name}
              onChange={(e) => editingRecipient 
                ? onEditingRecipientChange({...editingRecipient, name: e.target.value})
                : onNewRecipientChange({...newRecipient, name: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
              placeholder="Recipient name"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Age</label>
            <input
              type="number"
              value={editingRecipient ? editingRecipient.age : newRecipient.age}
              onChange={(e) => editingRecipient 
                ? onEditingRecipientChange({...editingRecipient, age: parseInt(e.target.value)})
                : onNewRecipientChange({...newRecipient, age: parseInt(e.target.value)})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Gender</label>
            <select
              value={editingRecipient ? editingRecipient.gender : newRecipient.gender}
              onChange={(e) => editingRecipient 
                ? onEditingRecipientChange({...editingRecipient, gender: e.target.value})
                : onNewRecipientChange({...newRecipient, gender: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all appearance-none bg-white"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Blood Type</label>
            <select
              value={editingRecipient ? editingRecipient.bloodType : newRecipient.bloodType}
              onChange={(e) => editingRecipient 
                ? onEditingRecipientChange({...editingRecipient, bloodType: e.target.value})
                : onNewRecipientChange({...newRecipient, bloodType: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all appearance-none bg-white"
            >
              {bloodTypes.filter(t => t !== "All").map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Phone</label>
            <input
              type="tel"
              value={editingRecipient ? editingRecipient.phone : newRecipient.phone}
              onChange={(e) => editingRecipient 
                ? onEditingRecipientChange({...editingRecipient, phone: e.target.value})
                : onNewRecipientChange({...newRecipient, phone: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
              placeholder="+92 300 0000000"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Hospital</label>
            <input
              type="text"
              value={editingRecipient ? editingRecipient.hospital : newRecipient.hospital}
              onChange={(e) => editingRecipient 
                ? onEditingRecipientChange({...editingRecipient, hospital: e.target.value})
                : onNewRecipientChange({...newRecipient, hospital: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
              placeholder="Hospital name"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">City</label>
            <input
              type="text"
              value={editingRecipient ? editingRecipient.city : newRecipient.city}
              onChange={(e) => editingRecipient 
                ? onEditingRecipientChange({...editingRecipient, city: e.target.value})
                : onNewRecipientChange({...newRecipient, city: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
              placeholder="City"
            />
          </div>
        </div>
      </GlobalModal>

      {/* View Recipient Modal */}
      <GlobalModal
        isOpen={!!viewingRecipient}
        onClose={onViewModalClose}
        title="Recipient Profile"
        description={viewingRecipient ? `ID: #${viewingRecipient.id}` : ""}
        maxWidth="max-w-md"
      >
        {viewingRecipient && (
          <div className="space-y-6">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-3xl font-bold text-[#9F0712] border-4 border-white shadow-md">
                {viewingRecipient.name.charAt(0)}
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#9F0712]">{viewingRecipient.name}</h3>
              <p className="text-sm text-gray-500 font-medium">{viewingRecipient.age} years • {viewingRecipient.gender}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-red-50 rounded-2xl border border-red-100 flex flex-col items-center justify-center text-center">
                <p className="text-[10px] uppercase tracking-widest text-[#9F0712] font-black mb-1">Blood Type</p>
                <div className="flex items-center justify-center gap-1.5 text-2xl font-black text-[#9F0712]">
                  <Droplet size={20} />
                  {viewingRecipient.bloodType}
                </div>
              </div>
              <div className="p-3 bg-red-50 rounded-2xl border border-red-100 flex flex-col items-center justify-center text-center">
                <p className="text-[10px] uppercase tracking-widest text-red-400 font-black mb-1">Last Received</p>
                <p className="text-xs font-bold text-red-700">{viewingRecipient.lastReceived}</p>
              </div>
            </div>

            <div className="space-y-3 bg-gray-50 p-4 rounded-2xl">
              {[
                {
                  icon: MapPin,
                  val: `${viewingRecipient.hospital ?? 'N/A'}${viewingRecipient.city ? `, ${viewingRecipient.city}` : ''}`,
                  label: "Location",
                },
                { icon: Phone, val: viewingRecipient.phone || 'N/A', label: "Contact" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#9F0712] shadow-sm">
                    <item.icon size={16} />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase font-bold text-gray-400 leading-none mb-1">{item.label}</p>
                    <p className="text-xs font-bold text-[#9F0712]">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={onViewModalClose}
              className="w-full py-3 bg-[#9F0712] text-white rounded-xl font-bold text-sm hover:bg-[#8a0610] transition-colors cursor-pointer shadow-lg shadow-red-100"
            >
              Close Profile
            </button>
          </div>
        )}
      </GlobalModal>
    </>
  );
}
