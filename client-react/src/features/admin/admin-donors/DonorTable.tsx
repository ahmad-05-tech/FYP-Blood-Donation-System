"use client";

import { Eye, Edit, Trash2 } from "lucide-react";

interface Donor {
  id: string | number;
  userId?: string;
  name: string;
  email: string;
  phone: string;
  bloodType: string;
  status: "Active" | "Inactive";
  lastDonation: string;
  totalDonations: number;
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

interface DonorTableProps {
  donors: Donor[];
  onView: (donor: Donor) => void;
  onEdit: (donor: Donor) => void;
  onDelete: (id: string | number) => void;
  onStatusChange: (id: string | number) => void;
}

export default function DonorTable({ donors, onView, onEdit, onDelete, onStatusChange }: DonorTableProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto custom-scrollbar">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Donor</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Blood Type</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Status</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Last Donation</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Total</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {donors.map((donor) => (
              <tr key={donor.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-[#9F0712]">{donor.name}</p>
                    <p className="text-sm text-gray-500">{donor.email}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-[#9F0712]/10 text-[#9F0712] rounded-full text-sm font-medium">
                    {donor.bloodType}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button 
                    onClick={() => onStatusChange(donor.id)}
                    className={`px-3 py-1 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                      donor.status === "Active" 
                        ? "bg-green-100 text-green-600 hover:bg-green-200" 
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}>
                    {donor.status}
                  </button>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{donor.lastDonation}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{formatDate(donor.lastDonation)}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{donor.totalDonations} donation{donor.totalDonations === 1 ? "" : "s"}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => onView(donor)}
                      className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors"
                      title="View"
                    >
                      <Eye size={18} className="text-[#9F0712]" />
                    </button>
                    <button 
                      onClick={() => onEdit(donor)}
                      className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors"
                      title="Edit"
                    >
                      <Edit size={18} className="text-blue-500" />
                    </button>
                    <button 
                      onClick={() => onDelete(donor.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} className="text-[#9F0712]" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden divide-y divide-gray-100">
        {donors.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No donors found</div>
        ) : (
          donors.map((donor) => (
            <div key={donor.id} className="p-4 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#9F0712]/10 rounded-full flex items-center justify-center text-[#9F0712] font-bold">
                    {donor.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-[#9F0712]">{donor.name}</p>
                    <p className="text-xs text-gray-500">{donor.email}</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-[#9F0712]/10 text-[#9F0712] rounded-lg text-xs font-bold">
                  {donor.bloodType}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-gray-50 p-2 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Status</p>
                  <button 
                    onClick={() => onStatusChange(donor.id)}
                    className={`text-xs font-bold ${donor.status === "Active" ? "text-green-600" : "text-gray-500"}`}
                  >
                    {donor.status}
                  </button>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Total</p>
                  <p className="text-xs font-bold text-gray-700">{donor.totalDonations} Donation{donor.totalDonations === 1 ? "" : "s"}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg col-span-2">
                  <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Last Donation</p>
                  <p className="text-xs font-bold text-gray-700">{formatDate(donor.lastDonation)}</p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button 
                  onClick={() => onView(donor)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-50 text-gray-600 rounded-lg text-xs font-bold"
                >
                  <Eye size={14} /> View
                </button>
                <button 
                  onClick={() => onEdit(donor)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold"
                >
                  <Edit size={14} /> Edit
                </button>
                <button 
                  onClick={() => onDelete(donor.id)}
                  className="p-2 bg-red-50 text-[#9F0712] rounded-lg"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
