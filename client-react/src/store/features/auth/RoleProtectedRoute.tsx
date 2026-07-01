'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLazyGetMeQuery } from './authApi';
import { clearCredentials, setUser } from './authSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

type RoleProtectedRouteProps = {
  allowedRoles: string[];
  children: React.ReactNode;
};

export default function RoleProtectedRoute({
  allowedRoles,
  children,
}: RoleProtectedRouteProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { accessToken, user, isHydrated } = useAppSelector((state) => state.auth);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [getMe] = useLazyGetMeQuery();

  const normalizedAllowedRoles = useMemo(
    () => allowedRoles.map((role) => role.toLowerCase()),
    [allowedRoles],
  );

  useEffect(() => {
    let active = true;

    const verifyRole = async () => {
      if (!isHydrated) {
        return;
      }

      if (!accessToken) {
        dispatch(clearCredentials());
        router.replace('/login');
        return;
      }

      let profile = user;

      if (!profile) {
        try {
          profile = await getMe().unwrap();
          dispatch(setUser(profile));
        } catch {
          if (!active) {
            return;
          }
          dispatch(clearCredentials());
          router.replace('/login');
          return;
        }
      }

      if (!active) {
        return;
      }

      const role = profile?.role?.toLowerCase();
      if (!role || !normalizedAllowedRoles.includes(role)) {
        router.replace('/');
        return;
      }

      setIsAuthorized(true);
    };

    void verifyRole();

    return () => {
      active = false;
    };
  }, [
    accessToken,
    dispatch,
    getMe,
    isHydrated,
    normalizedAllowedRoles,
    router,
    user,
  ]);

  if (!isHydrated || !isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-700 text-sm">
        Checking access permissions...
      </div>
    );
  }

  return <>{children}</>;
}
