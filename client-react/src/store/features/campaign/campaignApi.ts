import { baseApi } from '@/store/api/baseApi';

export interface PublicCampaign {
  id: string;
  name: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Completed' | 'Upcoming' | string;
  participantsCount: number;
  targetCount: number;
}

export interface PublicCampaignsResponse {
  campaigns: PublicCampaign[];
  total: number;
  page: number;
  limit: number;
}

export interface PublicCampaignDetailResponse {
  campaign: PublicCampaign;
}

export interface JoinCampaignResponse {
  success: boolean;
  campaign: PublicCampaign;
}

export interface DonateIntentResponse {
  success: boolean;
  complaintId: string;
  campaign: PublicCampaign | null;
}

export const campaignApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPublicCampaigns: builder.query<
      PublicCampaignsResponse,
      { page?: number; limit?: number }
    >({
      query: ({ page = 1, limit = 20 }) =>
        `/campaigns?page=${page}&limit=${limit}`,
      providesTags: [{ type: 'Admin', id: 'CAMPAIGNS_PUBLIC' }],
    }),

    getPublicCampaignById: builder.query<PublicCampaignDetailResponse, string>({
      query: (id) => `/campaigns/${id}`,
      providesTags: (_result, _error, id) => [
        { type: 'Admin', id: 'CAMPAIGNS_PUBLIC' },
        { type: 'Admin', id: `CAMPAIGN_PUBLIC_${id}` },
      ],
    }),

    submitCampaignDonateIntent: builder.mutation<
      DonateIntentResponse,
      {
        id: string;
        name: string;
        email?: string;
        phone: string;
        bloodGroup: string;
        preferredDate: string;
        notes?: string;
      }
    >({
      query: ({ id, ...body }) => ({
        url: `/campaigns/${id}/donate-intent`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (_result, _error, input) => [
        { type: 'Admin', id: 'CAMPAIGNS_PUBLIC' },
        { type: 'Admin', id: `CAMPAIGN_PUBLIC_${input.id}` },
      ],
    }),
  }),
});

export const {
  useGetPublicCampaignsQuery,
  useGetPublicCampaignByIdQuery,
  useSubmitCampaignDonateIntentMutation,
} = campaignApi;
