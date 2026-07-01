
"use client";

import { Mail, Phone, Calendar } from "lucide-react";
import { Droplet, MapPin, Activity, BadgeCheck, Weight, Ruler, User } from "lucide-react";
import GlobalModal from "@/components/common/dashboard/GlobalModal";

export interface Donor {
  id: string | number;
  userId?: string;
  name: string;
  email: string;
  phone: string;
  bloodType: string;
  status: "Active" | "Inactive";
  lastDonation: string;
  totalDonations: number;
  address?: string;
  city?: string;
  registrationDate?: string;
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

interface DonorModalsProps {
  isAddModalOpen: boolean;
  onAddModalClose: () => void;
  editingDonor: Donor | null;
  onEditModalClose: () => void;
  viewingDonor: Donor | null;
  onViewModalClose: () => void;
  newDonor: Partial<Donor>;
  onNewDonorChange: (donor: Partial<Donor>) => void;
  onEditingDonorChange: (donor: Donor) => void;
  onSubmitNew: () => void;
  onSubmitEdit: () => void;
  bloodTypes: string[];
}

export default function DonorModals({
  isAddModalOpen,
  onAddModalClose,
  editingDonor,
  onEditModalClose,
  viewingDonor,
  onViewModalClose,
  newDonor,
  onNewDonorChange,
  onEditingDonorChange,
  onSubmitNew,
  onSubmitEdit,
  bloodTypes,
}: DonorModalsProps) {
  return (
    <>
      <GlobalModal
        isOpen={isAddModalOpen || !!editingDonor}
        onClose={() => {
          onAddModalClose();
          onEditModalClose();
        }}
        title={editingDonor ? "Edit Donor" : "Add New Donor"}
        description={editingDonor ? "Update donor information" : "Enter details for the new donor"}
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
              onClick={() => editingDonor ? onSubmitEdit() : onSubmitNew()}
              className="px-5 py-1.5 bg-[#9F0712] text-white rounded-xl font-medium hover:bg-[#8a0610] transition-colors cursor-pointer text-sm"
            >
              {editingDonor ? "Update Donor" : "Add Donor"}
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Full Name</label>
            <input
              type="text"
              value={editingDonor ? editingDonor.name : newDonor.name}
              onChange={(e) => editingDonor 
                ? onEditingDonorChange({...editingDonor, name: e.target.value})
                : onNewDonorChange({...newDonor, name: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
              placeholder="e.g. John Doe"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Email</label>
            <input
              type="email"
              value={editingDonor ? editingDonor.email : newDonor.email}
              onChange={(e) => editingDonor 
                ? onEditingDonorChange({...editingDonor, email: e.target.value})
                : onNewDonorChange({...newDonor, email: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
              placeholder="john@example.com"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Phone</label>
            <input
              type="tel"
              value={editingDonor ? editingDonor.phone : newDonor.phone}
              onChange={(e) => editingDonor 
                ? onEditingDonorChange({...editingDonor, phone: e.target.value})
                : onNewDonorChange({...newDonor, phone: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
              placeholder="+92 300 0000000"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">Blood Type</label>
            <select
              value={editingDonor ? editingDonor.bloodType : newDonor.bloodType}
              onChange={(e) => editingDonor 
                ? onEditingDonorChange({...editingDonor, bloodType: e.target.value})
                : onNewDonorChange({...newDonor, bloodType: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all appearance-none bg-white"
            >
              {bloodTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#9F0712] uppercase tracking-wider mb-1.5">City</label>
            <input
              type="text"
              value={editingDonor ? editingDonor.city : newDonor.city}
              onChange={(e) => editingDonor 
                ? onEditingDonorChange({...editingDonor, city: e.target.value})
                : onNewDonorChange({...newDonor, city: e.target.value})}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#9F0712] text-sm transition-all"
              placeholder="Karachi"
            />
          </div>
        </div>
      </GlobalModal>

      {/* View Donor Modal */}
      <GlobalModal
        isOpen={!!viewingDonor}
        onClose={onViewModalClose}
        title="Donor Profile"
        maxWidth="max-w-2xl"
      >
        {viewingDonor && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50 via-white to-rose-50 p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-3xl font-black text-[#9F0712] shadow-sm border border-red-100">
                    {viewingDonor.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-[#9F0712]">{viewingDonor.name}</h3>
                    <p className="text-sm text-gray-500">{viewingDonor.city || "City not available"}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#9F0712]/10 text-[#9F0712] text-xs font-bold">{viewingDonor.bloodType}</span>
                      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-bold">{viewingDonor.status}</span>
                      {viewingDonor.donationType && (
                        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">{viewingDonor.donationType}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 min-w-[220px]">
                  <div className="rounded-2xl bg-white p-3 border border-red-100 text-center">
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black">Total Donations</p>
                    <p className="text-2xl font-black text-[#9F0712] mt-1">{viewingDonor.totalDonations}</p>
                  </div>
                  <div className="rounded-2xl bg-white p-3 border border-red-100 text-center">
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black">Rating</p>
                    <p className="text-2xl font-black text-[#9F0712] mt-1">{viewingDonor.rating?.toFixed(1) ?? "N/A"}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { icon: Droplet, label: "Last Donation", value: formatDate(viewingDonor.lastDonation) },
                { icon: Calendar, label: "Registered", value: formatDate(viewingDonor.registrationDate) },
                { icon: BadgeCheck, label: "Availability", value: viewingDonor.availability ? "Available" : "Unavailable" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-gray-100 bg-gray-50 p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#9F0712] shadow-sm shrink-0">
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
                { icon: Mail, label: "Email", value: viewingDonor.email },
                { icon: Phone, label: "Phone", value: viewingDonor.phone },
                { icon: MapPin, label: "City", value: viewingDonor.city || "Not available" },
                { icon: User, label: "Age / Gender", value: viewingDonor.age && viewingDonor.gender ? `${viewingDonor.age} years • ${viewingDonor.gender}` : "Not available" },
                { icon: Weight, label: "Weight", value: viewingDonor.weight || "Not available" },
                { icon: Ruler, label: "Height / BMI", value: viewingDonor.height || viewingDonor.bmi ? `${viewingDonor.height || "--"} • BMI ${viewingDonor.bmi ?? "N/A"}` : "Not available" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-gray-100 bg-white p-4">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black mb-2">{item.label}</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#1D3557]">
                    <item.icon size={16} className="text-[#9F0712]" />
                    <span>{item.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black mb-2">Medical Conditions</p>
                <p className="text-sm text-gray-700 leading-relaxed">{viewingDonor.medicalConditions || "None reported"}</p>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black mb-2">Allergies</p>
                <p className="text-sm text-gray-700 leading-relaxed">{viewingDonor.allergies || "None reported"}</p>
              </div>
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
