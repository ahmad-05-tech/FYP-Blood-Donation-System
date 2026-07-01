import { Building, Mail, Phone, Check, X, Calendar } from "lucide-react";
import GlobalModal from "@/components/common/dashboard/GlobalModal";
import { Complaint } from "./types";
import { getStatusColor, getPriorityColor } from "./utils";

interface ComplaintModalsProps {
  viewingComplaint: Complaint | null;
  setViewingComplaint: (complaint: Complaint | null) => void;
  resolvingComplaint: Complaint | null;
  setResolvingComplaint: (complaint: Complaint | null) => void;
  resolutionText: string;
  setResolutionText: (text: string) => void;
  handleStatusChange: (id: string | number, newStatus: "Pending" | "Resolved" | "Rejected", resolution?: string) => void;
}

export default function ComplaintModals({
  viewingComplaint,
  setViewingComplaint,
  resolvingComplaint,
  setResolvingComplaint,
  resolutionText,
  setResolutionText,
  handleStatusChange,
}: ComplaintModalsProps) {
  return (
    <>
      {/* Resolve Modal */}
      <GlobalModal
        isOpen={!!resolvingComplaint}
        onClose={() => setResolvingComplaint(null)}
        title="Resolve Complaint"
        description={resolvingComplaint ? `Provide a resolution for: ${resolvingComplaint.subject}` : ""}
        footer={
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => setResolvingComplaint(null)}
              className="px-5 py-1.5 border border-gray-200 text-gray-600 rounded-lg hover:bg-white transition-colors cursor-pointer text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (resolvingComplaint) {
                  handleStatusChange(resolvingComplaint.id, "Resolved", resolutionText);
                }
              }}
              className="px-5 py-1.5 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors cursor-pointer text-sm"
              disabled={!resolutionText.trim()}
            >
              Confirm Resolution
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1D3557] uppercase tracking-wider mb-1.5">Resolution Action Taken</label>
            <textarea
              value={resolutionText}
              onChange={(e) => setResolutionText(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-green-500 h-28 resize-none text-sm transition-all"
              placeholder="Describe how this issue was resolved..."
            />
          </div>
        </div>
      </GlobalModal>

      {/* View Details Modal */}
      <GlobalModal
        isOpen={!!viewingComplaint}
        onClose={() => setViewingComplaint(null)}
        title={viewingComplaint ? viewingComplaint.subject : ""}
        description={viewingComplaint ? `Submitted on ${viewingComplaint.date}` : ""}
        maxWidth="max-w-2xl"
      >
        {viewingComplaint && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-100 bg-gradient-to-br from-slate-50 via-white to-rose-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${getStatusColor(viewingComplaint.status)}`}>
                    {viewingComplaint.status}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${getPriorityColor(viewingComplaint.priority)}`}>
                    {viewingComplaint.priority} Priority
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-gray-100 text-gray-600">
                    {viewingComplaint.category}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-gray-400 font-black uppercase tracking-widest">
                  <Calendar size={12} />
                  {viewingComplaint.date}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-3">From</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#1D3557] shadow-sm">
                    <Building size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-[#1D3557] text-sm leading-tight">{viewingComplaint.from}</p>
                    <p className="text-[10px] text-gray-500 mt-1">Complaint origin</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-4">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-3">Contact</p>
                <div className="space-y-2 text-xs text-gray-700">
                  {viewingComplaint.email && <p className="flex items-center gap-2"><Mail size={12} /> {viewingComplaint.email}</p>}
                  {viewingComplaint.phone && <p className="flex items-center gap-2"><Phone size={12} /> {viewingComplaint.phone}</p>}
                  {!viewingComplaint.email && !viewingComplaint.phone && <p className="text-gray-500">No direct contact details provided.</p>}
                </div>
              </div>
            </div>

            <div className="p-4 bg-red-50/30 rounded-2xl border border-red-100/50">
              <p className="text-[9px] font-black text-[#9F0712] uppercase tracking-widest mb-1.5">Description</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                &quot;{viewingComplaint.description}&quot;
              </p>
            </div>

            {viewingComplaint.resolution && (
              <div className="p-4 bg-green-50/50 rounded-2xl border border-green-100/50">
                <p className="text-[9px] font-black text-green-600 uppercase tracking-widest mb-1.5">Resolution Action</p>
                <p className="text-sm text-green-800 leading-relaxed font-medium">
                  &quot;{viewingComplaint.resolution}&quot;
                </p>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              {viewingComplaint.status === "Pending" && (
                <>
                  <button
                    onClick={() => setResolvingComplaint(viewingComplaint)}
                    className="flex-1 py-3 bg-green-600 text-white rounded-xl font-bold text-sm hover:bg-green-700 transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-green-100"
                  >
                    <Check size={18} />
                    Resolve Now
                  </button>
                  <button
                    onClick={() => handleStatusChange(viewingComplaint.id, "Rejected")}
                    className="flex-1 py-3 bg-[#9F0712] text-white rounded-xl font-bold text-sm hover:bg-[#8a0610] transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-red-100"
                  >
                    <X size={18} />
                    Reject
                  </button>
                </>
              )}
            </div>
            
            <button
              onClick={() => setViewingComplaint(null)}
              className="w-full py-3 border border-gray-200 text-gray-600 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Close Details
            </button>
          </div>
        )}
      </GlobalModal>
    </>
  );
}
