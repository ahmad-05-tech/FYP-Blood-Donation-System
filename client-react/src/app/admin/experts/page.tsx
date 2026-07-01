"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Trash2, X, Upload, Eye, Edit } from "lucide-react";
import { toast } from "sonner";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import {
  useCreateAdminExpertMutation,
  useDeleteAdminExpertMutation,
  useGetAdminExpertsQuery,
  useUpdateAdminExpertMutation,
} from "@/store/features/admin/adminApi";
import { useGetDonorUploadSignatureMutation } from "@/store/features/donor/donorApi";

interface ExpertRecord {
  id: string;
  name: string;
  title: string;
  description: string;
  image: string;
  linkedin?: string;
  twitter?: string;
  email?: string;
  status: "Active" | "Inactive";
}

export default function AdminExpertsPage() {
  const { data } = useGetAdminExpertsQuery({ page: 1, limit: 50 });
  const [createExpert] = useCreateAdminExpertMutation();
  const [updateExpert] = useUpdateAdminExpertMutation();
  const [deleteExpert] = useDeleteAdminExpertMutation();
  const [getUploadSignature] = useGetDonorUploadSignatureMutation();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [viewingExpert, setViewingExpert] = useState<ExpertRecord | null>(null);
  const [editingExpert, setEditingExpert] = useState<ExpertRecord | null>(null);
  const [form, setForm] = useState({
    name: "",
    title: "",
    description: "",
    image: "",
    linkedin: "",
    twitter: "",
    email: "",
    status: "Active" as "Active" | "Inactive",
  });

  const experts = (data?.experts ?? []) as ExpertRecord[];

  const resetForm = () => {
    setForm({
      name: "",
      title: "",
      description: "",
      image: "",
      linkedin: "",
      twitter: "",
      email: "",
      status: "Active",
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const uploadConfig = await getUploadSignature().unwrap();
      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", uploadConfig.apiKey);
      formData.append("timestamp", String(uploadConfig.timestamp));
      formData.append("signature", uploadConfig.signature);
      formData.append("folder", uploadConfig.folder);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${uploadConfig.cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        const errorPayload = (await response.json().catch(() => null)) as {
          error?: { message?: string };
        } | null;
        throw new Error(errorPayload?.error?.message || "Upload failed");
      }

      const data = (await response.json()) as { secure_url?: string };
      if (!data.secure_url) {
        throw new Error("Missing image URL");
      }

      setForm((prev) => ({ ...prev, image: data.secure_url || "" }));
      toast.success("Image uploaded successfully.");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to upload image. Please try again.";
      toast.error(message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async () => {
    if (!form.name || !form.title) {
      toast.error("Name and title are required.");
      return;
    }

    try {
      if (editingExpert) {
        await updateExpert({ id: editingExpert.id, ...form }).unwrap();
        toast.success("Expert updated.");
      } else {
        await createExpert(form).unwrap();
        toast.success("Expert created.");
      }

      resetForm();
      setIsAddModalOpen(false);
      setEditingExpert(null);
    } catch {
      toast.error(editingExpert ? "Failed to update expert." : "Failed to create expert.");
    }
  };

  const startCreate = () => {
    setEditingExpert(null);
    resetForm();
    setIsAddModalOpen(true);
  };

  const startEdit = (expert: ExpertRecord) => {
    setEditingExpert(expert);
    setForm({
      name: expert.name,
      title: expert.title,
      description: expert.description || "",
      image: expert.image || "",
      linkedin: expert.linkedin || "",
      twitter: expert.twitter || "",
      email: expert.email || "",
      status: expert.status,
    });
    setIsAddModalOpen(true);
  };

  const handleToggleStatus = async (
    id: string,
    status: "Active" | "Inactive"
  ) => {
    try {
      await updateExpert({
        id,
        status: status === "Active" ? "Inactive" : "Active",
      }).unwrap();
      toast.success("Expert status updated.");
    } catch {
      toast.error("Failed to update expert status.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteExpert(id).unwrap();
      toast.success("Expert deleted.");
    } catch {
      toast.error("Failed to delete expert.");
    }
  };

  return (
    <div className="space-y-6">
      <GlobalDashboardHeader
        title="Medical Experts"
        description="Manage medical experts shown on public website"
        action={
          <button
            onClick={startCreate}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#9F0712] text-white rounded-xl font-medium hover:bg-[#8a0610] transition-colors"
          >
            <Plus size={18} />
            Add Expert
          </button>
        }
      />

      <div className="rounded-xl border border-gray-200 bg-white overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Expert
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Title
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Status
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {experts.map((expert) => (
              <tr key={expert.id}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {expert.image && (
                      <img
                        src={expert.image}
                        alt={expert.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                    )}
                    <div>
                      <p className="font-semibold text-gray-900">
                        {expert.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {expert.email || "No email"}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {expert.title}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      expert.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {expert.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setViewingExpert(expert)}
                      className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                      title="View details"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      onClick={() => startEdit(expert)}
                      className="p-2 rounded-lg text-amber-600 hover:bg-amber-50 transition-colors"
                      title="Edit expert"
                    >
                      <Edit size={14} />
                    </button>
                    <button
                      onClick={() =>
                        handleToggleStatus(
                          expert.id,
                          expert.status as "Active" | "Inactive"
                        )
                      }
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-white hover:bg-slate-700"
                    >
                      Toggle Status
                    </button>
                    <button
                      onClick={() => handleDelete(expert.id)}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {experts.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-gray-500">
                  No experts added yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {(isAddModalOpen || !!editingExpert) && (
        <div className="fixed inset-0 z-50 flex items-center justify-start sm:justify-center p-2 sm:p-6">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => {
              setIsAddModalOpen(false);
              setEditingExpert(null);
            }}
          />
          <div className="relative z-10 w-full max-w-2xl max-h-[calc(100vh-1rem)] overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 px-4 sm:px-5 py-3 sm:py-4 border-b border-slate-200 flex items-center justify-between bg-white z-10">
              <h2 className="text-base sm:text-lg font-black text-slate-900">
                {editingExpert ? "Edit Expert" : "Add New Expert"}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingExpert(null);
                }}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500 shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-6">
              {/* Image Upload */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  Expert Image
                </p>
                <div className="flex items-center gap-4">
                  {form.image && (
                    <img
                      src={form.image}
                      alt="preview"
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                  )}
                  <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-gray-300 hover:border-gray-400 cursor-pointer transition-colors">
                    <Upload size={16} />
                    <span className="text-sm font-medium text-gray-600">
                      {isUploading ? "Uploading..." : "Click to upload image"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={isUploading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Name *
                  </label>
                  <input
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#9F0712] focus:ring-1 focus:ring-[#9F0712]"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    value={form.title}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#9F0712] focus:ring-1 focus:ring-[#9F0712]"
                    placeholder="e.g., Cardiologist"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#9F0712] focus:ring-1 focus:ring-[#9F0712]"
                    placeholder="Email address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        status: e.target.value as "Active" | "Inactive",
                      }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#9F0712] focus:ring-1 focus:ring-[#9F0712]"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#9F0712] focus:ring-1 focus:ring-[#9F0712]"
                  rows={3}
                  placeholder="Brief description about the expert"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    LinkedIn URL
                  </label>
                  <input
                    value={form.linkedin}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        linkedin: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#9F0712] focus:ring-1 focus:ring-[#9F0712]"
                    placeholder="https://linkedin.com/in/..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Twitter URL
                  </label>
                  <input
                    value={form.twitter}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        twitter: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#9F0712] focus:ring-1 focus:ring-[#9F0712]"
                    placeholder="https://twitter.com/..."
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <button
                  onClick={handleSave}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-[#9F0712] text-white font-semibold hover:bg-[#8a0610] transition-colors"
                >
                  {editingExpert ? "Update Expert" : "Create Expert"}
                </button>
                <button
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingExpert(null);
                    resetForm();
                  }}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Expert Modal */}
      {viewingExpert && (
        <div className="fixed inset-0 z-50 flex items-center justify-start sm:justify-center p-2 sm:p-6">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setViewingExpert(null)}
          />
          <div className="relative z-10 w-full max-w-2xl max-h-[calc(100vh-1rem)] overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 px-4 sm:px-5 py-3 sm:py-4 border-b border-slate-200 flex items-center justify-between bg-white z-10">
              <h2 className="text-base sm:text-lg font-black text-slate-900">
                Expert Details
              </h2>
              <button
                type="button"
                onClick={() => setViewingExpert(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500 shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-6">
              {/* Expert Image */}
              {viewingExpert.image && (
                <div className="flex justify-center">
                  <img
                    src={viewingExpert.image}
                    alt={viewingExpert.name}
                    className="w-32 h-32 rounded-lg object-cover border border-gray-200"
                  />
                </div>
              )}

              {/* Expert Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-gray-500 mb-1">Name</p>
                  <p className="text-gray-900 font-semibold">{viewingExpert.name}</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-gray-500 mb-1">Title</p>
                  <p className="text-gray-900 font-semibold">{viewingExpert.title}</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-gray-500 mb-1">Email</p>
                  <p className="text-gray-900 text-sm">{viewingExpert.email || "N/A"}</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-gray-500 mb-1">Status</p>
                  <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                    viewingExpert.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}>
                    {viewingExpert.status}
                  </span>
                </div>
              </div>

              {/* Description */}
              {viewingExpert.description && (
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-gray-500 mb-2">Description</p>
                  <p className="text-gray-700 text-sm">{viewingExpert.description}</p>
                </div>
              )}

              {/* Social Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {viewingExpert.linkedin && (
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-gray-500 mb-1">LinkedIn</p>
                    <Link href={viewingExpert.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm break-all">
                      View Profile
                    </Link>
                  </div>
                )}
                {viewingExpert.twitter && (
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-gray-500 mb-1">Twitter</p>
                    <Link href={viewingExpert.twitter} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm break-all">
                      View Profile
                    </Link>
                  </div>
                )}
              </div>

              {/* Delete Action */}
              <div className="flex gap-3 pt-4 border-t">
                <button
                  onClick={() => {
                    handleDelete(viewingExpert.id);
                    setViewingExpert(null);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors text-sm sm:text-base flex items-center justify-center gap-2"
                >
                  <Trash2 size={16} />
                  Delete Expert
                </button>
                <button
                  onClick={() => setViewingExpert(null)}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors text-sm sm:text-base"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
