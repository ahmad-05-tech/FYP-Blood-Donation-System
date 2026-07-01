'use client';

import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { hydrateFromStorage } from './features/auth/authSlice';
import { store } from './store';

type Props = {
  children: React.ReactNode;
};

export default function ReduxProvider({ children }: Props) {
  useEffect(() => {
    store.dispatch(hydrateFromStorage());
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
