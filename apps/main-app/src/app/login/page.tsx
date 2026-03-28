'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Stack,
  Container,
  Box
} from '@mui/material';
import { api } from '../../lib/api';
import { useDispatch } from 'react-redux';
import { AppDispatch, fetchSession } from '../../redux/store';
import { redirectByRole } from '../../lib/auth';
import AuthBootstrap from '../../components/AuthBootstrap';

export default function LoginPage() {
  const [form, setForm] = useState({
    email: 'finney@example.com',
    password: 'StrongPass@123'
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [requiresManualClick, setRequiresManualClick] = useState(false);
  const [userRoles, setUserRoles] = useState<string[]>([]);
  const dispatch = useDispatch<AppDispatch>();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);
    setRequiresManualClick(false);

    try {
      const { data } = await api.post('/auth/login', form);
      setMessage(data.message || 'Logged in successfully');

      if (data?.data?.token) {
        const token = data.data.token;
        const cookieBase = `; path=/; max-age=604800; SameSite=Lax`;
        
        // Sync with backend cookie name 'mfy_access'
        document.cookie = `mfy_access=${token}${cookieBase}`;
        document.cookie = `m4u_token=${token}${cookieBase}`;
      }

      const roles: string[] = data?.data?.user?.roles || [];
      setUserRoles(roles);
      await dispatch(fetchSession());

      const success = redirectByRole(roles);
      if (!success) {
        setRequiresManualClick(true);
      }
    } catch (err: any) {
      setError(err?.response?.data?.error || err?.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleManualOpen = () => {
    redirectByRole(userRoles);
  };

  return (
    <>
      <AuthBootstrap />
      <Container maxWidth="sm">
        <Box sx={{ mt: 10 }}>
          <Card elevation={4}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h4" fontWeight={700} textAlign="center" gutterBottom>
                Welcome Back
              </Typography>

              <Typography variant="body2" color="text.secondary" textAlign="center" mb={4}>
                Sign in to your MadeForYou account
              </Typography>

              <form onSubmit={submit}>
                <Stack spacing={3}>
                  <TextField
                    label="Email"
                    type="email"
                    fullWidth
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />

                  <TextField
                    label="Password"
                    type="password"
                    fullWidth
                    required
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />

                  {!requiresManualClick ? (
                    <Button type="submit" variant="contained" size="large" fullWidth disabled={loading}>
                      {loading ? 'Logging in...' : 'Log In'}
                    </Button>
                  ) : (
                    <Button variant="contained" color="secondary" size="large" fullWidth onClick={handleManualOpen}>
                      Open Dashboard
                    </Button>
                  )}

                  {message ? (
                    <Typography color="success.main" textAlign="center">
                      {message}
                    </Typography>
                  ) : null}

                  {error ? (
                    <Typography color="error.main" textAlign="center">
                      {error}
                    </Typography>
                  ) : null}
                </Stack>
              </form>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </>
  );
}