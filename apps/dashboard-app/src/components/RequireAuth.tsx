'use client';

import { useEffect } from 'react';
import { CircularProgress, Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState, fetchSession } from '../redux/store';
import { redirectByRole, hasRole } from '../lib/auth';

type Props = {
  children: React.ReactNode;
  allowedRoles: string[];
  fallbackUrl?: string;
};

export default function RequireAuth({ children, allowedRoles, fallbackUrl }: Props) {
  const { user, loading, initialized } = useSelector((state: RootState) => state.auth);

    console.log(user,"useruseruser2")
  useEffect(() => {
    if (!initialized || loading) return;

    if (user) {
      const allowed = allowedRoles.some((role) => hasRole(user?.roles, role));
      if (!allowed) {
        if (fallbackUrl) {
          window.location.href = fallbackUrl;
        } else {
          redirectByRole(user.roles);
        }
      }
    } else {
      window.location.href = 'http://localhost:3000/login';
    }
  }, [loading, initialized, user, allowedRoles, fallbackUrl]);

  if (!initialized || (loading && !user)) {
    return (
      <Box minHeight="100vh" display="flex" alignItems="center" justifyContent="center" flexDirection="column" gap={2}>
        <CircularProgress />
        <Typography>Checking session...</Typography>
      </Box>
    );
  }

  const allowed = allowedRoles.some((role) => hasRole(user?.roles, role));

  if (!allowed) return null;

  return <>{children}</>;
}