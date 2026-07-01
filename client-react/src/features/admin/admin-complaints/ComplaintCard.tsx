import { AlertCircle, Building, Calendar, Eye, Check, X, Trash2 } from "lucide-react";
import { Complaint } from "./types";
import { getStatusIcon, getStatusColor, getPriorityColor } from "./utils";

interface ComplaintCardProps {
  complaint: Complaint;
  onView: (complaint: Complaint) => void;
  onResolve: (complaint: Complaint) => void;
  onReject: (id: string | number) => void;
  onDelete: (id: string | number) => void;
}

export default function ComplaintCard({
  complaint,
  onView,
  onResolve,
  onReject,
  onDelete,
}: ComplaintCardProps) {
  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-[#1D3557]/15 shrink-0">
            <AlertCircle size={20} className="text-[#1D3557]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="font-semibold text-[#1D3557] truncate">{complaint.subject}</h3>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getPriorityColor(complaint.priority)}`}>
                {complaint.priority}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1 text-xs text-gray-500 font-medium">
              <Building size={14} />
              <span className="truncate">{complaint.from}</span>
            </div>
            <p className="text-sm text-gray-600 mt-2 line-clamp-2 leading-relaxed">{complaint.description}</p>
            <div className="flex items-center gap-4 mt-3 flex-wrap">
              <span className="px-2 py-0.5 bg-gray-50 text-gray-500 border border-gray-100 rounded text-[10px] font-bold uppercase tracking-wider">{complaint.category}</span>
              <span className="flex items-center gap-1 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                <Calendar size={12} />
                {complaint.date}
              </span>
            </div>
          </div>
        </div>
        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-50">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(complaint.status)}`}>
            {getStatusIcon(complaint.status)}
            {complaint.status}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-end gap-2 mt-4 pt-4 border-t border-gray-100 flex-wrap">
        <button 
          onClick={() => onView(complaint)}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold text-[#1D3557] hover:bg-[#1D3557]/5 border border-transparent hover:border-[#1D3557]/10 rounded-lg cursor-pointer transition-colors"
        >
          <Eye size={16} />
          View Details
        </button>
        {complaint.status === "Pending" && (
          <>
            <button 
              onClick={() => onResolve(complaint)}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold text-green-600 hover:bg-green-50 rounded-lg cursor-pointer transition-colors"
            >
              <Check size={16} />
              Resolve
            </button>
            <button 
              onClick={() => onReject(complaint.id)}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg cursor-pointer transition-colors"
            >
              <X size={16} />
              Reject
            </button>
          </>
        )}
        <button 
          onClick={() => onDelete(complaint.id)}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
