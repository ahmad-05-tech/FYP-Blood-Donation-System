import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, AuthTokens, UserProfile } from './auth.types';

const AUTH_STORAGE_KEY = 'blood_donation_auth';

function readStoredAuth(): Pick<AuthState, 'accessToken' | 'refreshToken'> {
  if (typeof window === 'undefined') {
    return { accessToken: null, refreshToken: null };
  }

  let rawAuth: string | null = null;
  try {
    rawAuth = window.localStorage.getItem(AUTH_STORAGE_KEY);
  } catch {
    return { accessToken: null, refreshToken: null };
  }

  if (!rawAuth) {
    return { accessToken: null, refreshToken: null };
  }

  try {
    const parsed = JSON.parse(rawAuth) as {
      accessToken?: string;
      refreshToken?: string;
    };

    return {
      accessToken: parsed.accessToken ?? null,
      refreshToken: parsed.refreshToken ?? null,
    };
  } catch {
    return { accessToken: null, refreshToken: null };
  }
}

function persistAuth(accessToken: string | null, refreshToken: string | null) {
  if (typeof window === 'undefined') {
    return;
  }

  if (!accessToken && !refreshToken) {
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore storage failures
    }
    return;
  }

  try {
    window.localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({ accessToken, refreshToken }),
    );
  } catch {
    // ignore storage failures
  }
}

const stored = readStoredAuth();

const initialState: AuthState = {
  accessToken: stored.accessToken,
  refreshToken: stored.refreshToken,
  user: null,
  // This app runs client-side; make hydration immediate to avoid infinite loaders on refresh.
  isHydrated: typeof window === 'undefined' ? false : true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    hydrateFromStorage: (state) => {
      const storedAuth = readStoredAuth();
      state.accessToken = storedAuth.accessToken;
      state.refreshToken = storedAuth.refreshToken;
      state.isHydrated = true;
    },
    setCredentials: (state, action: PayloadAction<AuthTokens>) => {
      state.accessToken = action.payload.access_token;
      state.refreshToken = action.payload.refresh_token;
      state.isHydrated = true;
      persistAuth(state.accessToken, state.refreshToken);
    },
    setUser: (state, action: PayloadAction<UserProfile | null>) => {
      state.user = action.payload;
    },
    clearCredentials: (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.user = null;
      state.isHydrated = true;
      persistAuth(null, null);
    },
  },
});

export const { hydrateFromStorage, setCredentials, setUser, clearCredentials } = authSlice.actions;
export default authSlice.reducer;
