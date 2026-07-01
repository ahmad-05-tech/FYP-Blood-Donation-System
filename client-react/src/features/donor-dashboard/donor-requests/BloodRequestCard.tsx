"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  Eye,
  HeartPulse,
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Share2,
  User,
  X,
  XCircle,
} from "lucide-react";
import { toast } from 'sonner';
import type { BloodRequestItem } from "@/store/features/donor/donor.types";
import { useInitiateChat } from "@/hooks/useInitiateChat";

type RequestStatus = 'Pending' | 'Accepted' | 'Fulfilled' | 'Closed';

type RequestMode = 'received' | 'created';

interface BloodRequestCardProps {
  req: BloodRequestItem;
  index: number;
  mode: RequestMode;
  onUpdateStatus: (requestId: string, status: RequestStatus) => void;
  isUpdating: boolean;
  isHighlighted?: boolean;
}

function getStatusChipClass(status: RequestStatus) {
  if (status === 'Pending') return 'bg-amber-100 text-amber-700 border border-amber-200';
  if (status === 'Accepted') return 'bg-blue-100 text-blue-700 border border-blue-200';
  if (status === 'Fulfilled') return 'bg-emerald-100 text-emerald-700 border border-emerald-200';
  return 'bg-gray-200 text-gray-700 border border-gray-300';
}

export default function BloodRequestCard({
  req,
  index,
  mode,
  onUpdateStatus,
  isUpdating,
  isHighlighted = false,
}: BloodRequestCardProps) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const { initiateChat, isLoading: isInitiatingChat } = useInitiateChat();

  const canMessageRequester =
    mode === 'received' &&
    Boolean(req.requesterUserId && req.requesterEmail);

  const requesterDisplayName = req.requesterName || 'Recipient';

  const handleShare = async () => {
    try {
      const shareUrl = `${window.location.origin}/donor-dashboard/requests?sharedRequest=${req.requestId}&sharedTab=${mode}`;
      const shareText = `Blood request at ${req.hospital} (${req.bloodGroup}) - ${req.units} unit(s).`;

      if (navigator.share) {
        await navigator.share({ title: 'Blood Request', text: shareText, url: shareUrl });
        return;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        toast.success('Share link copied to clipboard.');
        return;
      }

      // Fallback copy
      const el = document.createElement('input');
      el.value = shareUrl;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      toast.success('Share link copied to clipboard.');
    } catch (err) {
      console.error('Share failed', err);
      toast.error('Could not share request. Please try again.');
    }
  };

  const handleMessageRequester = async () => {
    if (!canMessageRequester || !req.requesterUserId || !req.requesterEmail) {
      toast.error('Recipient chat info is not available for this request.');
      return;
    }

    const result = await initiateChat({
      participantId: req.requesterUserId,
      participantName: requesterDisplayName,
      participantEmail: req.requesterEmail,
    });

    if (!result.success && result.error) {
      toast.error(result.error);
    }
  };

  const primaryAction = (() => {
    if (mode === 'received') {
      if (req.status === 'Pending') {
        return { label: 'Accept Request', nextStatus: 'Accepted' as const, icon: HeartPulse };
      }
      if (req.status === 'Accepted') {
        return { label: 'Mark Fulfilled', nextStatus: 'Fulfilled' as const, icon: CheckCircle2 };
      }
      return null;
    }

    if (req.status === 'Closed') {
      return null;
    }

    return { label: 'Close Request', nextStatus: 'Closed' as const, icon: XCircle };
  })();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      id={`request-${req.requestId}`}
      className={`bg-white rounded-2xl border shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col ${
        isHighlighted
          ? 'border-emerald-400 ring-2 ring-emerald-200 shadow-lg'
          : 'border-gray-150 hover:border-gray-200'
      }`}
    >
      {/* Header with Gradient Background */}
      <div className="px-5 py-4 bg-gradient-to-r from-[#1D3557]/5 to-[#9F0712]/5 border-b border-gray-150">
          <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider
                    ${req.urgency === 'Critical' ? 'bg-red-100 text-red-700 animate-pulse shadow-sm' : 
                      req.urgency === 'High' ? 'bg-orange-100 text-orange-700 shadow-sm' : 
                      'bg-blue-100 text-blue-700 shadow-sm'}`}>
                    {req.urgency}
                </span>
                <span className={`inline-flex px-3 py-1 rounded-lg text-xs font-bold uppercase ${getStatusChipClass(req.status)}`}>
                  {req.status}
                </span>
              </div>
              <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                <Clock size={13} className="text-gray-400" /> {req.postedTime}
              </span>
          </div>
          <h3 className="text-xl font-bold text-[#1D3557] truncate mb-2" title={req.hospital}>{req.hospital}</h3>
          <p className="text-sm text-gray-600 flex items-center gap-2">
              <MapPin size={15} className="text-[#9F0712] flex-shrink-0" />
              <span className="truncate">{req.location}</span>
              <span className="text-xs bg-white border border-gray-200 px-2 py-1 rounded-md text-gray-700 font-medium ml-1 shrink-0">{req.distance}</span>
          </p>
      </div>

      {/* Body */}
      <div className="p-5 space-y-5 flex-1">
          {/* Blood Group and Patient Info */}
          <div className="flex items-center gap-4">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-red-100 rounded-2xl"></div>
                <div className="relative flex flex-col items-center justify-center h-full font-bold border border-red-200">
                  <span className="text-2xl font-black text-[#9F0712]">{req.bloodGroup}</span>
                  <span className="text-[9px] uppercase opacity-70 text-gray-700 font-semibold">Type</span>
                </div>
              </div>
              <div className="flex-1">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Patient</p>
                  <p className="text-base font-bold text-gray-900">{req.patientName}</p>
              </div>
               <div className="text-right bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Units</p>
                  <p className="text-lg font-bold text-[#9F0712]">{req.units} <span className="text-sm text-gray-600">Bags</span></p>
              </div>
          </div>

          {/* Recipient and Contact Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white px-4 py-3 hover:border-gray-300 transition-colors">
              <p className="text-xs uppercase tracking-wide text-gray-500 font-bold mb-2">Recipient</p>
              <p className="text-sm text-gray-900 font-semibold flex items-center gap-2">
                <BadgeCheck size={15} className="text-emerald-600 flex-shrink-0" />
                <span className="truncate">{requesterDisplayName}</span>
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white px-4 py-3 hover:border-gray-300 transition-colors">
              <p className="text-xs uppercase tracking-wide text-gray-500 font-bold mb-2">Contact</p>
              <p className="text-sm text-gray-900 font-semibold flex items-center gap-2">
                <Phone size={15} className="text-[#1D3557] flex-shrink-0" />
                <span className="truncate">{req.contact || 'N/A'}</span>
              </p>
            </div>
          </div>
      </div>

      {/* Footer / Actions */}
      <div className="p-4 border-t border-gray-150 bg-gradient-to-r from-white to-gray-50/50 grid grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => setIsDetailsOpen(true)}
            className="group flex items-center justify-center gap-1.5 px-2 py-2.5 bg-white border border-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all text-sm"
            aria-label="View request details"
          >
              <Eye size={16} />
              <span className="hidden md:inline">View</span>
          </button>
          <button
            type="button"
            onClick={handleMessageRequester}
            disabled={!canMessageRequester || isInitiatingChat}
            className="group flex items-center justify-center gap-1.5 px-2 py-2.5 bg-white border border-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
            title={canMessageRequester ? 'Chat with recipient' : 'Messaging unavailable for this request'}
            aria-label="Message recipient"
          >
              <MessageSquare size={16} />
              <span className="hidden md:inline">{isInitiatingChat ? '...' : 'Chat'}</span>
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="group flex items-center justify-center gap-1.5 px-2 py-2.5 bg-white border border-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all text-sm"
            aria-label="Share request"
          >
              <Share2 size={16} />
              <span className="hidden md:inline">Share</span>
          </button>
          <button
            type="button"
            disabled={!primaryAction || isUpdating}
            onClick={() => {
              if (primaryAction) {
                onUpdateStatus(req.requestId, primaryAction.nextStatus);
              }
            }}
            className="col-span-4 md:col-span-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-gradient-to-r from-[#9F0712] to-[#8a0610] text-white font-semibold rounded-lg hover:from-[#8a0610] hover:to-[#7a050a] transition-all shadow-md hover:shadow-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={primaryAction?.label ?? 'No action available'}
          >
              {primaryAction ? <primaryAction.icon size={16} /> : <HeartPulse size={16} />}
              {isUpdating ? 'Updating...' : (primaryAction?.label ? primaryAction.label.split(' ')[0] : 'No Action')}
          </button>
      </div>

      {isDetailsOpen && (
        <div className="fixed inset-0 z-50 p-4 sm:p-6 flex items-center justify-center">
          <button
            type="button"
            aria-label="Close details"
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsDetailsOpen(false)}
          />
          <div className="relative w-full max-w-2xl bg-white rounded-2xl border border-gray-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-150 bg-gradient-to-r from-[#1D3557] to-[#274a79] text-white flex items-center justify-between">
              <h4 className="text-lg sm:text-xl font-bold">Request Details</h4>
              <button
                type="button"
                onClick={() => setIsDetailsOpen(false)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-lg bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-4">
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">Patient Name</p>
                  <p className="text-base font-bold text-gray-900">{req.patientName || 'N/A'}</p>
                </div>
                <div className="rounded-lg bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-4">
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">Blood Group</p>
                  <p className="text-base font-bold text-[#9F0712]">{req.bloodGroup}</p>
                </div>
                <div className="rounded-lg bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-4">
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">Hospital</p>
                  <p className="text-base font-bold text-gray-900">{req.hospital}</p>
                </div>
                <div className="rounded-lg bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-4">
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">Units Needed</p>
                  <p className="text-base font-bold text-[#9F0712]">{req.units} Bags</p>
                </div>
              </div>

              <div className="rounded-lg bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-4">
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">Location</p>
                <p className="text-sm text-gray-900 flex items-center gap-2 mt-1">
                  <MapPin size={15} className="text-[#9F0712] flex-shrink-0" />
                  {req.location}
                </p>
              </div>

              <div className="rounded-lg bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-4 space-y-3">
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Recipient Information</p>
                <p className="text-sm text-gray-900 flex items-center gap-2">
                  <User size={15} className="text-[#1D3557] flex-shrink-0" />
                  <span className="font-semibold">{requesterDisplayName}</span>
                </p>
                <p className="text-sm text-gray-900 flex items-center gap-2">
                  <Mail size={15} className="text-[#1D3557] flex-shrink-0" />
                  <span className="font-semibold">{req.requesterEmail || 'Email not available'}</span>
                </p>
              </div>

              <div className="rounded-lg bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-4">
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">Contact</p>
                <p className="text-sm text-gray-900 font-semibold">{req.contact || 'N/A'}</p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-150 bg-gradient-to-r from-white to-gray-50 flex flex-wrap gap-3 justify-end">
              <button
                type="button"
                onClick={handleShare}
                className="px-4 py-2 rounded-lg border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors"
              >
                Share
              </button>
              <button
                type="button"
                onClick={handleMessageRequester}
                disabled={!canMessageRequester || isInitiatingChat}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#1D3557] to-[#274a79] text-white font-semibold text-sm hover:from-[#162944] hover:to-[#1f3d63] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isInitiatingChat ? 'Opening...' : 'Message Recipient'}
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
