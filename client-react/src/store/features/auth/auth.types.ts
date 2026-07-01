export type ApiMessageResponse = {
  message: string;
};

export type AuthTokens = {
  access_token: string;
  refresh_token: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type SignupRequest = {
  name: string;
  email: string;
  password: string;
};

export type OtpRequest = {
  email: string;
};

export type VerifyOtpRequest = {
  email: string;
  otp: string;
};

export type UserProfile = {
  sub: string;
  email: string;
  name: string;
  role: string;
  iat?: number;
  exp?: number;
};

export type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: UserProfile | null;
  isHydrated: boolean;
};
