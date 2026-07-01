import { baseApi } from '@/store/api/baseApi';
import type {
  CreateAppointmentRequest,
  CreateBloodRequestInput,
  CreateDonorRequest,
  DonorAppointmentsResponse,
  DonorDashboardResponse,
  DonorHistoryResponse,
  HideHistoryEntryInput,
  DonorProfile,
  DonorPublic,
  DonorRequestsResponse,
  DonorSettingsResponse,
  DonorUploadSignatureResponse,
  UpdateBloodRequestStatusInput,
  UpdateDonorRequest,
  UpdateNotificationSettingsRequest,
} from './donor.types';

export const donorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllDonors: builder.query<DonorPublic[], void>({
      query: () => '/donors',
      providesTags: [{ type: 'Donor', id: 'LIST' }],
    }),
    getMyDonorProfile: builder.query<DonorProfile, void>({
      query: () => '/donors/me',
      providesTags: [{ type: 'Donor', id: 'MINE' }],
    }),
    getDonorUploadSignature: builder.mutation<DonorUploadSignatureResponse, void>({
      query: () => ({ url: '/donors/upload-signature', method: 'POST' }),
    }),
    getDonorDashboard: builder.query<DonorDashboardResponse, void>({
      query: () => '/donors/dashboard',
      providesTags: [{ type: 'Donor', id: 'DASHBOARD' }],
    }),
    getDonorAppointments: builder.query<DonorAppointmentsResponse, void>({
      query: () => '/donors/appointments',
      providesTags: [{ type: 'Donor', id: 'APPOINTMENTS' }],
    }),
    createDonorAppointment: builder.mutation<unknown, CreateAppointmentRequest>({
      query: (body) => ({ url: '/donors/appointments', method: 'POST', body }),
      invalidatesTags: [
        { type: 'Donor', id: 'APPOINTMENTS' },
        { type: 'Donor', id: 'HISTORY' },
        { type: 'Donor', id: 'DASHBOARD' },
      ],
    }),
    cancelDonorAppointment: builder.mutation<unknown, string>({
      query: (appointmentId) => ({
        url: `/donors/appointments/${appointmentId}/cancel`,
        method: 'PATCH',
      }),
      invalidatesTags: [
        { type: 'Donor', id: 'APPOINTMENTS' },
        { type: 'Donor', id: 'HISTORY' },
        { type: 'Donor', id: 'DASHBOARD' },
      ],
    }),
    getDonorHistory: builder.query<DonorHistoryResponse, void>({
      query: () => '/donors/history',
      providesTags: [{ type: 'Donor', id: 'HISTORY' }],
    }),
    hideDonorHistoryEntry: builder.mutation<{ deleted: boolean }, HideHistoryEntryInput>({
      query: ({ sourceType, sourceId }) => ({
        url: `/donors/history/${sourceType}/${sourceId}/hide`,
        method: 'PATCH',
      }),
      invalidatesTags: [{ type: 'Donor', id: 'HISTORY' }],
    }),
    getDonorRequests: builder.query<DonorRequestsResponse, void>({
      query: () => '/donors/requests',
      providesTags: [{ type: 'Donor', id: 'REQUESTS' }],
    }),
    createDonorRequest: builder.mutation<unknown, CreateBloodRequestInput>({
      query: (body) => ({ url: '/donors/requests', method: 'POST', body }),
      invalidatesTags: [
        { type: 'Donor', id: 'REQUESTS' },
        { type: 'Donor', id: 'DASHBOARD' },
        { type: 'Donor', id: 'HISTORY' },
        { type: 'Admin', id: 'DASHBOARD' },
        { type: 'Admin', id: 'STATS' },
        { type: 'Admin', id: 'RECIPIENTS' },
      ],
    }),
    updateDonorRequestStatus: builder.mutation<
      unknown,
      UpdateBloodRequestStatusInput
    >({
      query: ({ requestId, status }) => ({
        url: `/donors/requests/${requestId}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: [
        { type: 'Donor', id: 'REQUESTS' },
        { type: 'Donor', id: 'DASHBOARD' },
        { type: 'Donor', id: 'HISTORY' },
        { type: 'Admin', id: 'DASHBOARD' },
        { type: 'Admin', id: 'STATS' },
        { type: 'Admin', id: 'RECIPIENTS' },
      ],
    }),
    getDonorSettings: builder.query<DonorSettingsResponse, void>({
      query: () => '/donors/settings',
      providesTags: [{ type: 'Donor', id: 'SETTINGS' }],
    }),
    updateDonorSettings: builder.mutation<DonorSettingsResponse, UpdateNotificationSettingsRequest>({
      query: (body) => ({ url: '/donors/settings', method: 'PATCH', body }),
      invalidatesTags: [
        { type: 'Donor', id: 'SETTINGS' },
        { type: 'Donor', id: 'DASHBOARD' },
      ],
    }),
    createDonorProfile: builder.mutation<DonorProfile, CreateDonorRequest>({
      query: (body) => ({ url: '/donors', method: 'POST', body }),
      invalidatesTags: [
        { type: 'Donor', id: 'LIST' },
        { type: 'Donor', id: 'MINE' },
        { type: 'Donor', id: 'DASHBOARD' },
      ],
    }),
    updateDonorProfile: builder.mutation<DonorProfile, UpdateDonorRequest>({
      query: (body) => ({ url: '/donors/me', method: 'PATCH', body }),
      invalidatesTags: [
        { type: 'Donor', id: 'LIST' },
        { type: 'Donor', id: 'MINE' },
        { type: 'Donor', id: 'DASHBOARD' },
      ],
    }),
  }),
});

export const {
  useGetAllDonorsQuery,
  useGetDonorAppointmentsQuery,
  useCreateDonorAppointmentMutation,
  useCancelDonorAppointmentMutation,
  useGetDonorDashboardQuery,
  useGetDonorHistoryQuery,
  useHideDonorHistoryEntryMutation,
  useGetMyDonorProfileQuery,
  useGetDonorUploadSignatureMutation,
  useGetDonorRequestsQuery,
  useCreateDonorRequestMutation,
  useUpdateDonorRequestStatusMutation,
  useGetDonorSettingsQuery,
  useUpdateDonorSettingsMutation,
  useCreateDonorProfileMutation,
  useUpdateDonorProfileMutation,
} = donorApi;
