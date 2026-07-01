"use client";

import { Eye, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import ReviewModals from "@/features/admin/admin-reviews/ReviewModals";
import {
  useDeleteAdminReviewMutation,
  useGetAdminReviewsQuery,
  useUpdateAdminReviewStatusMutation,
} from "@/store/features/admin/adminApi";

export default function AdminReviewsPage() {
  const { data } = useGetAdminReviewsQuery({ page: 1, limit: 50 });
  const [updateStatus] = useUpdateAdminReviewStatusMutation();
  const [deleteReview] = useDeleteAdminReviewMutation();
  const [viewingReview, setViewingReview] = useState<any>(null);
  const reviews = data?.reviews ?? [];

  const handleUpdateStatus = async (
    id: string,
    status: "Pending" | "Approved" | "Rejected",
  ) => {
    try {
      await updateStatus({ id, status }).unwrap();
      toast.success("Review status updated.");
    } catch {
      toast.error("Failed to update review status.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteReview(id).unwrap();
      toast.success("Review deleted.");
    } catch {
      toast.error("Failed to delete review.");
    }
  };

  return (
    <div className="space-y-6">
      <GlobalDashboardHeader
        title="Reviews Moderation"
        description="Approve or reject user-submitted reviews before showing on website"
      />

      <div className="rounded-xl border border-gray-200 bg-white overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Reviewer</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Review</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rating</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {reviews.map((review) => (
              <tr key={review.id}>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <p className="font-semibold text-gray-900">{review.name}</p>
                  <p>{review.email || "No email"}</p>
                  <p className="text-xs text-gray-500">{review.location || "Unknown"}</p>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700 max-w-md">
                  <p className="line-clamp-2">{review.text}</p>
                </td>
                <td className="px-4 py-3 text-sm font-semibold">{review.rating}/5</td>
                <td className="px-4 py-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    review.status === "Approved"
                      ? "bg-green-100 text-green-700"
                      : review.status === "Rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-700"
                  }`}>
                    {review.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setViewingReview(review)}
                      className="p-2 rounded-lg text-[#9F0712] hover:bg-red-50"
                      title="View review"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(review.id, "Approved")}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-green-600 text-white hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(review.id, "Rejected")}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => handleDelete(review.id)}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {reviews.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-gray-500">
                  No reviews submitted yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ReviewModals
        viewingReview={viewingReview}
        onClose={() => setViewingReview(null)}
      />
    </div>
  );
}
