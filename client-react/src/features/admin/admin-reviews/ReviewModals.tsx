"use client";

import { Star, Mail, MapPin, Calendar, MessageSquare } from "lucide-react";
import GlobalModal from "@/components/common/dashboard/GlobalModal";

interface ReviewRecord {
  id: string;
  name: string;
  email?: string;
  rating: number;
  text: string;
  location?: string;
  type?: string;
  status: "Pending" | "Approved" | "Rejected";
  createdAt: string;
}

interface ReviewModalsProps {
  viewingReview: ReviewRecord | null;
  onClose: () => void;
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

export default function ReviewModals({ viewingReview, onClose }: ReviewModalsProps) {
  return (
    <GlobalModal
      isOpen={!!viewingReview}
      onClose={onClose}
      title={viewingReview ? `Review by ${viewingReview.name}` : "Review Details"}
      description={viewingReview ? `Review ID: #${viewingReview.id}` : ""}
      maxWidth="max-w-2xl"
    >
      {viewingReview && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50 via-white to-gray-50 p-5">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Status</p>
                <span className={`inline-flex mt-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest ${viewingReview.status === "Approved" ? "bg-green-100 text-green-700" : viewingReview.status === "Rejected" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>
                  {viewingReview.status}
                </span>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Rating</p>
                <div className="mt-2 flex items-center justify-end gap-1 text-[#9F0712] font-black text-xl">
                  <Star size={18} fill="currentColor" />
                  {viewingReview.rating}/5
                </div>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-black text-[#1D3557]">{viewingReview.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{viewingReview.type || "Donor"} review submitted for moderation</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-red-100 bg-red-50 p-4 text-center">
              <p className="text-[10px] uppercase tracking-widest text-[#9F0712] font-black mb-1">Reviewer</p>
              <p className="text-sm font-bold text-[#1D3557]">{viewingReview.name}</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black mb-1">Submitted</p>
              <p className="text-sm font-bold text-[#1D3557]">{formatDate(viewingReview.createdAt)}</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black mb-1">Location</p>
              <p className="text-sm font-bold text-[#1D3557]">{viewingReview.location || "Unknown"}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-gray-50 p-4 space-y-3">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Contact Details</p>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#9F0712] shadow-sm shrink-0">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase font-black text-gray-400 leading-none mb-1">Email</p>
                    <p className="font-bold text-[#1D3557] break-words">{viewingReview.email || "No email provided"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#9F0712] shadow-sm shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase font-black text-gray-400 leading-none mb-1">Location</p>
                    <p className="font-bold text-[#1D3557]">{viewingReview.location || "Unknown"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#9F0712] shadow-sm shrink-0">
                    <Calendar size={16} />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase font-black text-gray-400 leading-none mb-1">Date</p>
                    <p className="font-bold text-[#1D3557]">{formatDate(viewingReview.createdAt)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-gray-50 p-4 space-y-3">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Review Summary</p>
              <div className="rounded-xl bg-white border border-white p-3 text-sm text-gray-700 leading-relaxed">
                <div className="flex items-center gap-2 text-[#9F0712] font-bold mb-3">
                  <MessageSquare size={16} />
                  Full review content
                </div>
                <p>{viewingReview.text}</p>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 bg-[#9F0712] text-white rounded-xl font-bold text-sm hover:bg-[#8a0610] transition-colors cursor-pointer shadow-lg shadow-red-100"
          >
            Close Review
          </button>
        </div>
      )}
    </GlobalModal>
  );
}