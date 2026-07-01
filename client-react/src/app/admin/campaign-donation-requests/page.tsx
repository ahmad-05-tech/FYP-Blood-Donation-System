"use client";

import { toast } from "sonner";
import { Trash2, Eye } from "lucide-react";
import { useState } from "react";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import {
  useDeleteAdminCampaignDonationRequestMutation,
  useGetAdminCampaignDonationRequestsQuery,
  useUpdateAdminCampaignDonationRequestStatusMutation,
} from "@/store/features/admin/adminApi";

export default function CampaignDonationRequestsPage() {
  const { data } = useGetAdminCampaignDonationRequestsQuery({ page: 1, limit: 50 });
  const [updateStatus] = useUpdateAdminCampaignDonationRequestStatusMutation();
  const [deleteRequest] = useDeleteAdminCampaignDonationRequestMutation();
  const [viewingRequest, setViewingRequest] = useState<any>(null);
  const requests = data?.requests ?? [];

  const handleUpdateStatus = async (
    id: string,
    status: "Pending" | "Accepted" | "Rejected",
  ) => {
    try {
      await updateStatus({ id, status }).unwrap();
      toast.success(`Request ${status.toLowerCase()}.`);
    } catch {
      toast.error("Failed to update request status.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteRequest(id).unwrap();
      toast.success("Request deleted.");
    } catch {
      toast.error("Failed to delete request.");
    }
  };

  return (
    <div className="space-y-6">
      <GlobalDashboardHeader
        title="Campaign Donation Requests"
        description="Review campaign donor submissions and accept or reject"
      />

      <div className="rounded-xl border border-gray-200 bg-white overflow-x-auto">
        <table className="w-full min-w-[980px]">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Donor</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Request</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {requests.map((request) => (
              <tr key={request.id}>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <p className="font-semibold text-gray-900">{request.from}</p>
                  <p>{request.email || "No email"}</p>
                  <p>{request.phone || "No phone"}</p>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <p className="font-semibold text-gray-900">{request.subject}</p>
                  <p className="whitespace-pre-line text-xs text-gray-600 mt-1">{request.description}</p>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    request.status === "Accepted"
                      ? "bg-green-100 text-green-700"
                      : request.status === "Rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-700"
                  }`}>
                    {request.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setViewingRequest(request)}
                      className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                    >
                      <Eye size={14} />
                    </button>
                    {request.status === "Pending" && (
                      <>
                        <button
                          onClick={() => handleUpdateStatus(request.id, "Accepted")}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-green-600 text-white hover:bg-green-700"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(request.id, "Rejected")}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleDelete(request.id)}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {requests.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-gray-500">
                  No campaign donation requests yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {viewingRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setViewingRequest(null)}
          />
          <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-black text-slate-900">Request Details</h2>
              <button
                type="button"
                onClick={() => setViewingRequest(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-500 mb-1">Donor Name</p>
                  <p className="text-gray-900 font-semibold">{viewingRequest.from}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 mb-1">Email</p>
                  <p className="text-gray-900">{viewingRequest.email || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 mb-1">Phone</p>
                  <p className="text-gray-900">{viewingRequest.phone || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 mb-1">Status</p>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    viewingRequest.status === "Accepted"
                      ? "bg-green-100 text-green-700"
                      : viewingRequest.status === "Rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-700"
                  }`}>
                    {viewingRequest.status}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-500 mb-2">Campaign/Subject</p>
                <p className="text-gray-900 font-semibold">{viewingRequest.subject}</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-500 mb-2">Details/Message</p>
                <p className="text-gray-700 whitespace-pre-wrap">{viewingRequest.description}</p>
              </div>

              {viewingRequest.status === "Pending" && (
                <div className="flex gap-3 pt-4 border-t">
                  <button
                    onClick={() => {
                      handleUpdateStatus(viewingRequest.id, "Accepted");
                      setViewingRequest(null);
                    }}
                    className="flex-1 px-4 py-2.5 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => {
                      handleUpdateStatus(viewingRequest.id, "Rejected");
                      setViewingRequest(null);
                    }}
                    className="flex-1 px-4 py-2.5 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
