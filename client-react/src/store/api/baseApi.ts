import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { clearCredentials, setCredentials } from '@/store/features/auth/authSlice';
import { getTokenSub } from '@/store/features/auth/authToken';
import type { AuthState, AuthTokens } from '@/store/features/auth/auth.types';

type StoreState = {
  auth: AuthState;
};

const apiBaseUrl =
  (import.meta as unknown as { env?: Record<string, string | undefined> })?.env
    ?.VITE_API_URL ??
  // Back-compat with the original Next.js env var name.
  (globalThis as unknown as { process?: { env?: Record<string, string | undefined> } })
    ?.process?.env?.NEXT_PUBLIC_API_URL ??
  'http://localhost:5000';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: apiBaseUrl,
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as StoreState;
    const token = state.auth.accessToken;

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    const state = api.getState() as StoreState;
    const refreshToken = state.auth.refreshToken;
    const userId = state.auth.user?.sub ?? getTokenSub(refreshToken);

    if (!refreshToken || !userId) {
      api.dispatch(clearCredentials());
      return result;
    }

    const refreshResult = await rawBaseQuery(
      {
        url: '/auth/refresh',
        method: 'POST',
        body: { userId, refreshToken },
      },
      api,
      extraOptions,
    );

    if (refreshResult.data) {
      api.dispatch(setCredentials(refreshResult.data as AuthTokens));
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      api.dispatch(clearCredentials());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Auth', 'Donor', 'Admin', 'Chat'],
  // 'Donor' used by donorApi endpoints
  // 'Admin' used by adminApi endpoints
  // 'Chat' used by chatApi endpoints
  endpoints: () => ({}),
});
