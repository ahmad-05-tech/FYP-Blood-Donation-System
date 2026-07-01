import type { SignupRequest } from './auth.types';

const PENDING_SIGNUP_KEY = 'blood_donation_pending_signup';

type PendingSignupState = SignupRequest & {
  createdAt: number;
};

export function setPendingSignup(payload: SignupRequest) {
  if (typeof window === 'undefined') {
    return;
  }

  const data: PendingSignupState = {
    ...payload,
    createdAt: Date.now(),
  };

  window.sessionStorage.setItem(PENDING_SIGNUP_KEY, JSON.stringify(data));
}

export function getPendingSignup(): SignupRequest | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const raw = window.sessionStorage.getItem(PENDING_SIGNUP_KEY);
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as PendingSignupState;
    return {
      name: parsed.name,
      email: parsed.email,
      password: parsed.password,
    };
  } catch {
    return null;
  }
}

export function clearPendingSignup() {
  if (typeof window === 'undefined') {
    return;
  }

  window.sessionStorage.removeItem(PENDING_SIGNUP_KEY);
}
