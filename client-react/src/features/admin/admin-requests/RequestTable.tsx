"use client";

import { Eye, Edit, Trash2, Check, X } from "lucide-react";

interface BloodRequest {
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
  phone: string;
  reason?: string;
  source?: string;
}

interface RequestTableProps {
  requests: BloodRequest[];
  onView: (req: BloodRequest) => void;
  onEdit: (req: BloodRequest) => void;
  onDelete: (id: string | number) => void;
  onStatusChange: (id: string | number, status: "Pending" | "Approved" | "Rejected") => void;
}

export default function RequestTable({ requests, onView, onEdit, onDelete, onStatusChange }: RequestTableProps) {
  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "Emergency": return "bg-red-100 text-red-600";
      case "Urgent": return "bg-orange-100 text-orange-600";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending": return "bg-yellow-100 text-yellow-700";
      case "Approved": return "bg-green-100 text-green-700";
      case "Rejected": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto custom-scrollbar">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Patient</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Hospital</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Blood Type</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Units</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Urgency</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Status</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-[#9F0712]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {requests.map((req) => (
              <tr key={req.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-[#9F0712]">{req.patient}</p>
                    <p className="text-sm text-gray-500">{req.phone}</p>
                    <p className="text-xs text-gray-400">{req.source || req.requesterName || "Admin request desk"}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{req.hospital}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-red-50 text-[#9F0712] rounded-full text-sm font-medium">
                    {req.bloodType}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{req.units}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getUrgencyColor(req.urgency)}`}>
                    {req.urgency}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(req.status)}`}>
                    {req.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1">
                    {req.status === "Pending" && (
                      <>
                        <button 
                          onClick={() => onStatusChange(req.id, "Approved")}
                          className="p-2 hover:bg-green-50 rounded-lg cursor-pointer transition-colors"
                          title="Approve"
                        >
                          <Check size={18} className="text-green-600" />
                        </button>
                        <button 
                          onClick={() => onStatusChange(req.id, "Rejected")}
                          className="p-2 hover:bg-red-50 rounded-lg cursor-pointer transition-colors"
                          title="Reject"
                        >
                          <X size={18} className="text-red-600" />
                        </button>
                      </>
                    )}
                    <button 
                      onClick={() => onView(req)}
                      className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors"
                      title="View"
                    >
                      <Eye size={18} className="text-[#9F0712]" />
                    </button>
                    <button 
                      onClick={() => onEdit(req)}
                      className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors"
                      title="Edit"
                    >
                      <Edit size={18} className="text-red-500" />
                    </button>
                    <button 
                      onClick={() => onDelete(req.id)}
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
        {requests.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No requests found</div>
        ) : (
          requests.map((req) => (
            <div key={req.id} className="p-4 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-[#9F0712] font-bold">
                    {(req.patient?.charAt(0) || "U").toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-[#9F0712]">{req.patient || "Unknown"}</p>
                    <p className="text-xs text-gray-500">{req.hospital}</p>
                      <p className="text-[10px] text-gray-400">{req.source || req.requesterName || "Admin request desk"}</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-red-50 text-[#9F0712] rounded-lg text-xs font-bold">
                  {req.bloodType}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-gray-50 p-2 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Status</p>
                  <span className={`text-xs font-bold ${getStatusColor(req.status).split(' ')[1]}`}>
                    {req.status}
                  </span>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Urgency</p>
                  <span className={`text-xs font-bold ${getUrgencyColor(req.urgency).split(' ')[1]}`}>
                    {req.urgency}
                  </span>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Units</p>
                  <p className="text-xs font-bold text-gray-700">{req.units} Units</p>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Date</p>
                  <p className="text-xs font-bold text-gray-700">{req.date}</p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                {req.status === "Pending" && (
                  <div className="flex gap-2 mr-auto">
                    <button 
                      onClick={() => onStatusChange(req.id, "Approved")}
                      className="p-2 bg-green-50 text-green-600 rounded-lg"
                    >
                      <Check size={16} />
                    </button>
                    <button 
                      onClick={() => onStatusChange(req.id, "Rejected")}
                      className="p-2 bg-red-50 text-red-600 rounded-lg"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}
                <button 
                  onClick={() => onView(req)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 py-2 px-3 bg-gray-50 text-gray-600 rounded-lg text-xs font-bold"
                >
                  <Eye size={14} /> View
                </button>
                <button 
                  onClick={() => onEdit(req)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 py-2 px-3 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold"
                >
                  <Edit size={14} /> Edit
                </button>
                <button 
                  onClick={() => onDelete(req.id)}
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
