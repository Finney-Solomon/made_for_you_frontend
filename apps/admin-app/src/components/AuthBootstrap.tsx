'use client';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch, fetchSession } from '../redux/store';
import { redirectByRole } from '../lib/auth';

export default function AuthBootstrap() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const run = async () => {
      try {
        const action: any = await dispatch(fetchSession());
        const user = action?.payload;
        if (user?.roles?.length) {
          redirectByRole(user.roles);
        }
      } catch {
        // stay on page
      }
    };

    run();
  }, [dispatch]);

  return null;
}