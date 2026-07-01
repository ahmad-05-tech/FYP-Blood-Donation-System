import { baseApi } from '@/store/api/baseApi';
import type {
  AdminDashboardResponse,
  AdminDashboardStats,
  AdminDonorsListResponse,
  AdminUsersListResponse,
  AdminUserRecord,
  AdminRequestsListResponse,
  AdminRecipientsListResponse,
  AdminComplaintsListResponse,
  AdminCampaignsListResponse,
  AdminInventoryResponse,
  AdminReportsResponse,
  AdminNotificationsResponse,
  AdminReviewsListResponse,
  AdminExpertsListResponse,
  AdminCampaignDonationRequestsResponse,
} from './admin.types';
import { DonorPublic } from '../donor/donor.types';

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Admin Dashboard Overview
    getAdminDashboard: builder.query<AdminDashboardResponse, void>({
      query: () => '/admin/dashboard',
      providesTags: [{ type: 'Admin', id: 'DASHBOARD' }],
    }),

    // Get admin dashboard stats (can be a sub-endpoint or derived from dashboard)
    getAdminStats: builder.query<AdminDashboardStats, void>({
      query: () => '/admin/stats',
      providesTags: [{ type: 'Admin', id: 'STATS' }],
    }),

    // Admin Donors Management
    getAdminDonors: builder.query<AdminDonorsListResponse, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) => `/admin/donors?page=${page}&limit=${limit}`,
      providesTags: [{ type: 'Admin', id: 'DONORS' }],
    }),

    createAdminDonor: builder.mutation<
      unknown,
      {
        name: string;
        email: string;
        phone: string;
        bloodType: string;
        city?: string;
        address?: string;
      }
    >({
      query: (body) => ({
        url: '/admin/donors',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Admin', id: 'DONORS' }],
    }),

    updateAdminDonor: builder.mutation<
      unknown,
      {
        id: string;
        name?: string;
        email?: string;
        phone?: string;
        bloodType?: string;
        city?: string;
        address?: string;
        status?: 'Active' | 'Inactive';
      }
    >({
      query: ({ id, ...body }) => ({
        url: `/admin/donors/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: [{ type: 'Admin', id: 'DONORS' }],
    }),

    toggleAdminDonorStatus: builder.mutation<unknown, string>({
      query: (id) => ({
        url: `/admin/donors/${id}/status`,
        method: 'PATCH',
      }),
      invalidatesTags: [{ type: 'Admin', id: 'DONORS' }],
    }),

    deleteAdminDonor: builder.mutation<{ deleted: boolean }, string>({
      query: (id) => ({
        url: `/admin/donors/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Admin', id: 'DONORS' }],
    }),

    getAdminUsers: builder.query<AdminUsersListResponse, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) => `/admin/users?page=${page}&limit=${limit}`,
      providesTags: [{ type: 'Admin', id: 'USERS' }],
    }),

    getAdminUser: builder.query<AdminUserRecord, string>({
      query: (id) => `/admin/users/${id}`,
      providesTags: [{ type: 'Admin', id: 'USERS' }],
    }),

    updateAdminUserRole: builder.mutation<AdminUserRecord, { id: string; role: 'admin' | 'user' | 'donor' }>({
      query: ({ id, role }) => ({
        url: `/admin/users/${id}/role`,
        method: 'PATCH',
        body: { role },
      }),
      invalidatesTags: [{ type: 'Admin', id: 'USERS' }],
    }),

    deleteAdminUser: builder.mutation<{ deleted: boolean }, string>({
      query: (id) => ({
        url: `/admin/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Admin', id: 'USERS' }],
    }),

    // Admin Requests Management
    getAdminRequests: builder.query<AdminRequestsListResponse, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) => `/admin/requests?page=${page}&limit=${limit}`,
      providesTags: [{ type: 'Admin', id: 'REQUESTS' }],
    }),

    // Admin Recipients Management
    getAdminRecipients: builder.query<AdminRecipientsListResponse, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) => `/admin/recipients?page=${page}&limit=${limit}`,
      providesTags: [{ type: 'Admin', id: 'RECIPIENTS' }],
    }),

    createAdminRecipient: builder.mutation<
      unknown,
      {
        name: string;
        age?: number;
        gender?: string;
        bloodType: string;
        hospital: string;
        city?: string;
        phone?: string;
        status?: 'Active' | 'Inactive';
      }
    >({
      query: (body) => ({
        url: '/admin/recipients',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Admin', id: 'RECIPIENTS' }],
    }),

    updateAdminRecipient: builder.mutation<
      unknown,
      {
        id: string;
        name?: string;
        age?: number;
        gender?: string;
        bloodType?: string;
        hospital?: string;
        city?: string;
        phone?: string;
        status?: 'Active' | 'Inactive';
      }
    >({
      query: ({ id, ...body }) => ({
        url: `/admin/recipients/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: [{ type: 'Admin', id: 'RECIPIENTS' }],
    }),

    toggleAdminRecipientStatus: builder.mutation<unknown, string>({
      query: (id) => ({
        url: `/admin/recipients/${id}/status`,
        method: 'PATCH',
      }),
      invalidatesTags: [{ type: 'Admin', id: 'RECIPIENTS' }],
    }),

    deleteAdminRecipient: builder.mutation<{ deleted: boolean }, string>({
      query: (id) => ({
        url: `/admin/recipients/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Admin', id: 'RECIPIENTS' }],
    }),

    // Admin Complaints Management
    getAdminComplaints: builder.query<AdminComplaintsListResponse, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) => `/admin/complaints?page=${page}&limit=${limit}`,
      providesTags: [{ type: 'Admin', id: 'COMPLAINTS' }],
    }),

    // Admin Campaigns Management
    getAdminCampaigns: builder.query<AdminCampaignsListResponse, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) => `/admin/campaigns?page=${page}&limit=${limit}`,
      providesTags: [{ type: 'Admin', id: 'CAMPAIGNS' }],
    }),

    createAdminCampaign: builder.mutation<
      unknown,
      {
        name: string;
        description?: string;
        location?: string;
        startDate?: string;
        endDate?: string;
        status?: 'Active' | 'Completed' | 'Upcoming';
        targetCount?: number;
      }
    >({
      query: (body) => ({
        url: '/admin/campaigns',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Admin', id: 'CAMPAIGNS' }],
    }),

    updateAdminCampaign: builder.mutation<
      unknown,
      {
        id: string;
        name?: string;
        description?: string;
        location?: string;
        startDate?: string;
        endDate?: string;
        status?: 'Active' | 'Completed' | 'Upcoming';
        targetCount?: number;
        participantsCount?: number;
      }
    >({
      query: ({ id, ...body }) => ({
        url: `/admin/campaigns/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: [{ type: 'Admin', id: 'CAMPAIGNS' }],
    }),

    deleteAdminCampaign: builder.mutation<{ deleted: boolean }, string>({
      query: (id) => ({
        url: `/admin/campaigns/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Admin', id: 'CAMPAIGNS' }],
    }),

    // Admin Inventory Management
    getAdminInventory: builder.query<AdminInventoryResponse, void>({
      query: () => '/admin/inventory',
      providesTags: [{ type: 'Admin', id: 'INVENTORY' }],
    }),

    // Admin Reports
    getAdminReports: builder.query<AdminReportsResponse, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) => `/admin/reports?page=${page}&limit=${limit}`,
      providesTags: [{ type: 'Admin', id: 'REPORTS' }],
    }),

    // Admin Notifications
    getAdminNotifications: builder.query<AdminNotificationsResponse, void>({
      query: () => '/admin/notifications',
      providesTags: [{ type: 'Admin', id: 'NOTIFICATIONS' }],
    }),

    createAdminRequest: builder.mutation<
      unknown,
      {
        patient: string;
        hospital: string;
        bloodType: string;
        quantity: number;
        urgency: string;
        phone?: string;
        reason?: string;
      }
    >({
      query: (body) => ({
        url: '/admin/requests',
        method: 'POST',
        body,
      }),
      invalidatesTags: [
        { type: 'Admin', id: 'REQUESTS' },
        { type: 'Admin', id: 'DASHBOARD' },
        { type: 'Admin', id: 'STATS' },
      ],
    }),

    updateAdminRequest: builder.mutation<
      unknown,
      {
        id: string;
        patient?: string;
        hospital?: string;
        bloodType?: string;
        quantity?: number;
        urgency?: string;
        phone?: string;
        reason?: string;
      }
    >({
      query: ({ id, ...body }) => ({
        url: `/admin/requests/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: [{ type: 'Admin', id: 'REQUESTS' }],
    }),

    updateAdminRequestStatus: builder.mutation<
      unknown,
      { id: string; status: 'Pending' | 'Approved' | 'Rejected' }
    >({
      query: ({ id, status }) => ({
        url: `/admin/requests/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: [
        { type: 'Admin', id: 'REQUESTS' },
        { type: 'Admin', id: 'DASHBOARD' },
        { type: 'Admin', id: 'STATS' },
      ],
    }),

    deleteAdminRequest: builder.mutation<{ deleted: boolean }, string>({
      query: (id) => ({
        url: `/admin/requests/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [
        { type: 'Admin', id: 'REQUESTS' },
        { type: 'Admin', id: 'DASHBOARD' },
        { type: 'Admin', id: 'STATS' },
      ],
    }),

    updateAdminComplaintStatus: builder.mutation<
      unknown,
      { id: string; status: 'Pending' | 'Resolved' | 'Rejected'; resolution?: string }
    >({
      query: ({ id, ...body }) => ({
        url: `/admin/complaints/${id}/status`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: [{ type: 'Admin', id: 'COMPLAINTS' }],
    }),

    deleteAdminComplaint: builder.mutation<{ deleted: boolean }, string>({
      query: (id) => ({
        url: `/admin/complaints/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Admin', id: 'COMPLAINTS' }],
    }),

    adjustAdminInventoryUnits: builder.mutation<
      unknown,
      { bloodType: string; delta: number }
    >({
      query: ({ bloodType, delta }) => ({
        url: `/admin/inventory/${encodeURIComponent(bloodType)}`,
        method: 'PATCH',
        body: { delta },
      }),
      invalidatesTags: [
        { type: 'Admin', id: 'INVENTORY' },
        { type: 'Admin', id: 'DASHBOARD' },
        { type: 'Admin', id: 'STATS' },
      ],
    }),

    getAdminReviews: builder.query<AdminReviewsListResponse, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) => `/admin/reviews?page=${page}&limit=${limit}`,
      providesTags: [{ type: 'Admin', id: 'REVIEWS' }],
    }),

    updateAdminReviewStatus: builder.mutation<
      unknown,
      { id: string; status: 'Pending' | 'Approved' | 'Rejected' }
    >({
      query: ({ id, status }) => ({
        url: `/admin/reviews/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: [
        { type: 'Admin', id: 'REVIEWS' },
        { type: 'Admin', id: 'PUBLIC_REVIEWS' },
      ],
    }),

    deleteAdminReview: builder.mutation<{ deleted: boolean }, string>({
      query: (id) => ({
        url: `/admin/reviews/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [
        { type: 'Admin', id: 'REVIEWS' },
        { type: 'Admin', id: 'PUBLIC_REVIEWS' },
      ],
    }),

    getAdminExperts: builder.query<AdminExpertsListResponse, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) => `/admin/experts?page=${page}&limit=${limit}`,
      providesTags: [{ type: 'Admin', id: 'EXPERTS' }],
    }),

    createAdminExpert: builder.mutation<
      unknown,
      {
        name: string;
        title: string;
        description?: string;
        image?: string;
        linkedin?: string;
        twitter?: string;
        email?: string;
        status?: 'Active' | 'Inactive';
      }
    >({
      query: (body) => ({
        url: '/admin/experts',
        method: 'POST',
        body,
      }),
      invalidatesTags: [
        { type: 'Admin', id: 'EXPERTS' },
        { type: 'Admin', id: 'PUBLIC_EXPERTS' },
      ],
    }),

    updateAdminExpert: builder.mutation<
      unknown,
      {
        id: string;
        name?: string;
        title?: string;
        description?: string;
        image?: string;
        linkedin?: string;
        twitter?: string;
        email?: string;
        status?: 'Active' | 'Inactive';
      }
    >({
      query: ({ id, ...body }) => ({
        url: `/admin/experts/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: [
        { type: 'Admin', id: 'EXPERTS' },
        { type: 'Admin', id: 'PUBLIC_EXPERTS' },
      ],
    }),

    deleteAdminExpert: builder.mutation<{ deleted: boolean }, string>({
      query: (id) => ({
        url: `/admin/experts/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [
        { type: 'Admin', id: 'EXPERTS' },
        { type: 'Admin', id: 'PUBLIC_EXPERTS' },
      ],
    }),

    getAdminCampaignDonationRequests: builder.query<
      AdminCampaignDonationRequestsResponse,
      { page?: number; limit?: number }
    >({
      query: ({ page = 1, limit = 10 }) =>
        `/admin/campaign-donation-requests?page=${page}&limit=${limit}`,
      providesTags: [{ type: 'Admin', id: 'CAMPAIGN_DONATION_REQUESTS' }],
    }),

    updateAdminCampaignDonationRequestStatus: builder.mutation<
      unknown,
      { id: string; status: 'Pending' | 'Accepted' | 'Rejected' }
    >({
      query: ({ id, status }) => ({
        url: `/admin/campaign-donation-requests/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: [
        { type: 'Admin', id: 'CAMPAIGN_DONATION_REQUESTS' },
        { type: 'Admin', id: 'INVENTORY' },
        { type: 'Admin', id: 'DASHBOARD' },
        { type: 'Admin', id: 'STATS' },
      ],
    }),

    deleteAdminCampaignDonationRequest: builder.mutation<{ deleted: boolean }, string>({
      query: (id) => ({
        url: `/admin/campaign-donation-requests/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [
        { type: 'Admin', id: 'CAMPAIGN_DONATION_REQUESTS' },
        { type: 'Admin', id: 'INVENTORY' },
        { type: 'Admin', id: 'DASHBOARD' },
        { type: 'Admin', id: 'STATS' },
      ],
    }),

    exportAdminReports: builder.query<{ format: 'json' | 'csv'; content?: string; reports?: unknown[] }, { format?: 'json' | 'csv' }>({
      query: ({ format = 'json' }) => `/admin/reports/export?format=${format}`,
    }),
  }),
});

export const {
  useGetAdminDashboardQuery,
  useGetAdminStatsQuery,
  useGetAdminDonorsQuery,
  useCreateAdminDonorMutation,
  useUpdateAdminDonorMutation,
  useToggleAdminDonorStatusMutation,
  useDeleteAdminDonorMutation,
  useGetAdminUsersQuery,
  useGetAdminUserQuery,
  useUpdateAdminUserRoleMutation,
  useDeleteAdminUserMutation,
  useGetAdminRequestsQuery,
  useGetAdminRecipientsQuery,
  useCreateAdminRecipientMutation,
  useUpdateAdminRecipientMutation,
  useToggleAdminRecipientStatusMutation,
  useDeleteAdminRecipientMutation,
  useGetAdminComplaintsQuery,
  useGetAdminCampaignsQuery,
  useCreateAdminCampaignMutation,
  useUpdateAdminCampaignMutation,
  useDeleteAdminCampaignMutation,
  useGetAdminInventoryQuery,
  useGetAdminReportsQuery,
  useGetAdminNotificationsQuery,
  useCreateAdminRequestMutation,
  useUpdateAdminRequestMutation,
  useUpdateAdminRequestStatusMutation,
  useDeleteAdminRequestMutation,
  useUpdateAdminComplaintStatusMutation,
  useDeleteAdminComplaintMutation,
  useAdjustAdminInventoryUnitsMutation,
  useLazyExportAdminReportsQuery,
  useGetAdminReviewsQuery,
  useUpdateAdminReviewStatusMutation,
  useDeleteAdminReviewMutation,
  useGetAdminExpertsQuery,
  useCreateAdminExpertMutation,
  useUpdateAdminExpertMutation,
  useDeleteAdminExpertMutation,
  useGetAdminCampaignDonationRequestsQuery,
  useUpdateAdminCampaignDonationRequestStatusMutation,
  useDeleteAdminCampaignDonationRequestMutation,
} = adminApi;
