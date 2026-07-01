"use client";

import { Eye, Edit, Trash2 } from "lucide-react";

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

interface RecipientTableProps {
  recipients: Recipient[];
  onView: (recipient: Recipient) => void;
  onEdit: (recipient: Recipient) => void;
  onDelete: (id: string | number) => void;
  onStatusToggle: (id: string | number) => void;
}

export default function RecipientTable({ recipients, onView, onEdit, onDelete, onStatusToggle }: RecipientTableProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto custom-scrollbar">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Recipient</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Age/Gender</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Blood Type</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Location</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Status</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {recipients.map((recipient) => (
              <tr key={recipient.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center text-[#9F0712] font-bold">
                      {recipient.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{recipient.name}</p>
                      <p className="text-xs text-gray-500">{recipient.phone}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {(recipient.age ?? 'N/A')} / {recipient.gender || 'N/A'}
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-red-50 text-[#9F0712] rounded-full text-sm font-medium">
                    {recipient.bloodType}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600 truncate max-w-[200px]">
                  {recipient.hospital || 'N/A'}{recipient.city ? `, ${recipient.city}` : ''}
                </td>
                <td className="px-6 py-4">
                  <button 
                    onClick={() => onStatusToggle(recipient.id)}
                    className={`px-3 py-1 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                      recipient.status === "Active" 
                        ? "bg-green-100 text-green-600 hover:bg-green-200" 
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}>
                    {recipient.status}
                  </button>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => onView(recipient)}
                      className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors"
                      title="View"
                    >
                      <Eye size={18} className="text-[#9F0712]" />
                    </button>
                    <button 
                      onClick={() => onEdit(recipient)}
                      className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors"
                      title="Edit"
                    >
                      <Edit size={18} className="text-blue-500" />
                    </button>
                    <button 
                      onClick={() => onDelete(recipient.id)}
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
        {recipients.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No recipients found</div>
        ) : (
          recipients.map((recipient) => (
            <div key={recipient.id} className="p-4 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-[#9F0712] font-bold">
                    {recipient.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{recipient.name}</p>
                    <p className="text-xs text-gray-500">{recipient.phone}</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-red-50 text-[#9F0712] rounded-lg text-xs font-bold">
                  {recipient.bloodType}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-gray-50 p-2 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Status</p>
                  <button 
                    onClick={() => onStatusToggle(recipient.id)}
                    className={`text-xs font-bold ${recipient.status === "Active" ? "text-green-600" : "text-gray-500"}`}
                  >
                    {recipient.status}
                  </button>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Age / Gender</p>
                  <p className="text-xs font-bold text-gray-700">{recipient.age ?? 'N/A'} / {recipient.gender || 'N/A'}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg col-span-2">
                  <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Location</p>
                  <p className="text-xs font-bold text-gray-700 truncate">{recipient.hospital}, {recipient.city}</p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button 
                  onClick={() => onView(recipient)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-50 text-gray-600 rounded-lg text-xs font-bold"
                >
                  <Eye size={14} /> View
                </button>
                <button 
                  onClick={() => onEdit(recipient)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold"
                >
                  <Edit size={14} /> Edit
                </button>
                <button 
                  onClick={() => onDelete(recipient.id)}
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
