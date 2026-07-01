"use client";

import { useState, useMemo } from "react";
import { Ban, X, UserCog } from "lucide-react";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import { toast } from "sonner";
import {
  useDeleteAdminUserMutation,
  useGetAdminUsersQuery,
  useUpdateAdminUserRoleMutation,
} from "@/store/features/admin/adminApi";
import type { AdminUserRecord } from "@/store/features/admin/admin.types";

export default function UsersPage() {
  const { data, isLoading } = useGetAdminUsersQuery({ page: 1, limit: 100 });
  const [updateUserRole, { isLoading: isUpdatingRole }] = useUpdateAdminUserRoleMutation();
  const [deleteUser] = useDeleteAdminUserMutation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [viewingUser, setViewingUser] = useState<AdminUserRecord | null>(null);

  const transformedUsers = useMemo(() => data?.users ?? [], [data]);

  const filteredUsers = transformedUsers.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === "All" || user.role === selectedRole;
    const matchesStatus = selectedStatus === "All" || user.status === selectedStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleRoleChange = async (userId: string, role: AdminUserRecord['role']) => {
    try {
      await updateUserRole({ id: userId, role }).unwrap();
      toast.success('User role updated.');
    } catch {
      toast.error('Failed to update user role.');
    }
  };

  const handleDeleteUser = (userId: string) => {
    toast("Are you sure you want to delete this user?", {
      action: {
        label: "Delete",
        onClick: async () => {
          try {
            await deleteUser(userId).unwrap();
            toast.success('User deleted successfully.');
          } catch {
            toast.error('Failed to delete user.');
          }
        },
      },
    });
  };

  const roleOptions = ["All", "admin", "user", "donor"];
  const statuses = ["All", "Active", "Inactive"];

  const formatDate = (value?: string) => {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? value
      : date.toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
  };

  return (
    <div className="space-y-6">
      <GlobalDashboardHeader 
        title="Users Management"
        description="Manage all system users, donors, and admins"
        action={null}
      />

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">Total Users</div>
          <div className="text-2xl font-bold">{transformedUsers.length}</div>
          <div className="text-xs text-green-600 mt-2">From API</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">Active</div>
          <div className="text-2xl font-bold">{transformedUsers.filter(u => u.status === 'Active').length}</div>
          <div className="text-xs text-green-600 mt-2">Online</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">Inactive</div>
          <div className="text-2xl font-bold">{transformedUsers.filter(u => u.status === 'Inactive').length}</div>
          <div className="text-xs text-gray-600 mt-2">Offline</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">Admins</div>
          <div className="text-2xl font-bold">{transformedUsers.filter(u => u.role === 'admin').length}</div>
          <div className="text-xs text-red-600 mt-2">Elevated accounts</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F0712]"
          />
        </div>
        <select
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F0712]"
        >
          {roleOptions.map(role => (
            <option key={role} value={role}>{role === "All" ? "All Roles" : role.charAt(0).toUpperCase() + role.slice(1)}</option>
          ))}
        </select>
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F0712]"
        >
          {statuses.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">Loading users...</div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p className="text-lg">No users found</p>
            <p className="text-sm">Try adjusting your filters or search query</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">User</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Phone</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Role</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">City</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {user.image ? (
                          <img src={user.image} alt={user.name} className="w-8 h-8 rounded-full" />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-[#9F0712]/10 flex items-center justify-center">
                            <span className="text-xs font-bold text-[#9F0712]">{user.name.charAt(0)}</span>
                          </div>
                        )}
                        <span className="font-medium text-gray-900">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{user.phone}</td>
                    <td className="px-6 py-4">
                      <select
                        value={user.role}
                        onChange={(e) => handleRoleChange(user.id, e.target.value as AdminUserRecord['role'])}
                        disabled={isUpdatingRole}
                        className="px-3 py-1 bg-blue-50 text-blue-800 text-xs font-medium rounded-full border border-blue-100 disabled:opacity-60"
                      >
                        <option value="admin">admin</option>
                        <option value="user">user</option>
                        <option value="donor">donor</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        user.status === 'Active' ? 'bg-green-100 text-green-800' :
                        user.status === 'Inactive' ? 'bg-gray-100 text-gray-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{user.city || '-'}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setViewingUser(user)}
                          title="View full information"
                          className="px-3 py-1 text-xs rounded bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-1"
                        >
                          <UserCog size={14} />
                          View
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          title="Delete User"
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Ban size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {viewingUser && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4 py-6 sm:px-6">
          <div className="w-full max-w-3xl max-h-[calc(100vh-3rem)] rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">User Details</p>
                <h3 className="text-xl font-black text-slate-900 mt-1">{viewingUser.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setViewingUser(null)}
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-colors"
                aria-label="Close details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="px-6 py-5 space-y-6 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  ['Name', viewingUser.name],
                  ['Email', viewingUser.email],
                  ['Phone', viewingUser.phone],
                  ['Role', viewingUser.role],
                  ['Status', viewingUser.status],
                  ['Registered', formatDate(viewingUser.registeredDate)],
                  ['Last Active', formatDate(viewingUser.lastActive)],
                  ['City', viewingUser.city ?? '-'],
                  ['Blood Group', viewingUser.bloodGroup ?? '-'],
                ].map(([label, value]) => (
                  <div key={label as string} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label as string}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 break-words">{value as string}</p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-sm font-bold text-slate-900 mb-3">Donor Profile</p>
                {viewingUser.donorProfile ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      ['Donation Type', viewingUser.donorProfile.donationType ?? '-'],
                      ['Availability', viewingUser.donorProfile.availability ? 'Available' : 'Unavailable'],
                      ['Last Donation', formatDate(viewingUser.donorProfile.lastDonation)],
                      ['Age', viewingUser.donorProfile.age?.toString() ?? '-'],
                      ['Gender', viewingUser.donorProfile.gender ?? '-'],
                      ['Height', viewingUser.donorProfile.height ?? '-'],
                      ['Weight', viewingUser.donorProfile.weight ?? '-'],
                      ['BMI', viewingUser.donorProfile.bmi?.toString() ?? '-'],
                      ['Address', viewingUser.donorProfile.address ?? '-'],
                      ['Medical Conditions', viewingUser.donorProfile.medicalConditions ?? '-'],
                      ['Allergies', viewingUser.donorProfile.allergies ?? '-'],
                    ].map(([label, value]) => (
                      <div key={label as string} className="rounded-2xl border border-slate-100 bg-white p-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label as string}</p>
                        <p className="mt-1 text-sm font-semibold text-slate-900 break-words">{value as string}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                    No donor profile is linked to this account.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
