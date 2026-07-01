'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLazyGetMeQuery } from './authApi';
import { clearCredentials, setUser } from './authSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

type Props = {
  children: React.ReactNode;
};

export default function ProtectedRoute({ children }: Props) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { accessToken, user, isHydrated } = useAppSelector((state) => state.auth);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [getMe] = useLazyGetMeQuery();

  useEffect(() => {
    let active = true;

    const verifyAuth = async () => {
      if (!isHydrated) {
        return;
      }

      if (!accessToken) {
        dispatch(clearCredentials());
        router.replace('/login');
        return;
      }

      if (user) {
        if (active) {
          setIsAuthorized(true);
        }
        return;
      }

      try {
        const profile = await getMe().unwrap();
        if (!active) {
          return;
        }
        dispatch(setUser(profile));
        setIsAuthorized(true);
      } catch {
        if (!active) {
          return;
        }
        dispatch(clearCredentials());
        router.replace('/login');
      }
    };

    void verifyAuth();

    return () => {
      active = false;
    };
  }, [accessToken, dispatch, getMe, isHydrated, router, user]);

  if (!isHydrated || !isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-700 text-sm">
        Checking session...
      </div>
    );
  }

  return <>{children}</>;
}
