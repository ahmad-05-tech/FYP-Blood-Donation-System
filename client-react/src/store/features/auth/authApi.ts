import { baseApi } from '@/store/api/baseApi';
import { clearCredentials, setCredentials } from './authSlice';
import type {
  ApiMessageResponse,
  AuthTokens,
  LoginRequest,
  OtpRequest,
  SignupRequest,
  UserProfile,
  VerifyOtpRequest,
} from './auth.types';

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    sendOtp: builder.mutation<ApiMessageResponse, OtpRequest>({
      query: (body) => ({
        url: '/auth/send-otp',
        method: 'POST',
        body,
      }),
    }),
    verifyOtp: builder.mutation<ApiMessageResponse, VerifyOtpRequest>({
      query: (body) => ({
        url: '/auth/verify-otp',
        method: 'POST',
        body,
      }),
    }),
    signup: builder.mutation<AuthTokens, SignupRequest>({
      query: (body) => ({
        url: '/auth/signup',
        method: 'POST',
        body,
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setCredentials(data));
        } catch {
          // Error handled by caller UI.
        }
      },
    }),
    login: builder.mutation<AuthTokens, LoginRequest>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setCredentials(data));
        } catch {
          // Error handled by caller UI.
        }
      },
    }),
    getMe: builder.query<UserProfile, void>({
      query: () => ({
        url: '/auth/me',
        method: 'GET',
      }),
      providesTags: ['Auth'],
    }),
    logout: builder.mutation<ApiMessageResponse, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
        } finally {
          dispatch(clearCredentials());
        }
      },
    }),
    changePassword: builder.mutation<
      ApiMessageResponse,
      { currentPassword: string; newPassword: string }
    >({
      query: (body) => ({
        url: '/user/password',
        method: 'PATCH',
        body,
      }),
    }),
    deleteAccount: builder.mutation<ApiMessageResponse, void>({
      query: () => ({
        url: '/user/me',
        method: 'DELETE',
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
        } finally {
          dispatch(clearCredentials());
        }
      },
    }),
  }),
});

export const {
  useSendOtpMutation,
  useVerifyOtpMutation,
  useSignupMutation,
  useLoginMutation,
  useGetMeQuery,
  useLazyGetMeQuery,
  useLogoutMutation,
  useChangePasswordMutation,
  useDeleteAccountMutation,
} = authApi;
