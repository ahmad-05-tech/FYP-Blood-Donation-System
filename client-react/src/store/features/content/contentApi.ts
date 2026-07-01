import { baseApi } from '@/store/api/baseApi';

export interface PublicReview {
  id: string;
  text: string;
  name: string;
  location: string;
  type: string;
  rating: number;
  status: string;
  createdAt: string;
}

export interface PublicExpert {
  id: string;
  name: string;
  title: string;
  description: string;
  image: string;
  linkedin?: string;
  twitter?: string;
  email?: string;
  status: string;
}

export const contentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getApprovedReviews: builder.query<{ reviews: PublicReview[] }, { limit?: number }>({
      query: ({ limit = 12 }) => `/reviews?limit=${limit}`,
      providesTags: [{ type: 'Admin', id: 'PUBLIC_REVIEWS' }],
    }),

    submitReview: builder.mutation<
      { success: boolean; reviewId: string; message: string },
      {
        name: string;
        email?: string;
        rating: number;
        text: string;
        location?: string;
        type?: string;
      }
    >({
      query: (body) => ({
        url: '/reviews',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Admin', id: 'PUBLIC_REVIEWS' }],
    }),

    getPublicExperts: builder.query<{ experts: PublicExpert[] }, void>({
      query: () => '/experts',
      providesTags: [{ type: 'Admin', id: 'PUBLIC_EXPERTS' }],
    }),
  }),
});

export const {
  useGetApprovedReviewsQuery,
  useSubmitReviewMutation,
  useGetPublicExpertsQuery,
} = contentApi;
