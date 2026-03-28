'use client';
import { useState } from 'react';
import { Card, CardContent, TextField, Button, Typography, Stack, Container, Box } from '@mui/material';
import { api } from '../../lib/api';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [form, setForm] = useState({ email: 'admin@madeforyou.local', password: 'StrongPass@123' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const { data } = await api.post('/auth/login', form);
      setMessage(data.message);
      // For Admin, we just need the cookie set by the API
      setTimeout(() => {
        window.location.href = '/';
      }, 500);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Admin login failed');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 10 }}>
        <Card elevation={4} sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <Box textAlign="center" mb={4}>
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                Admin Portal
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Secure access for super administrators only
              </Typography>
            </Box>

            <form onSubmit={submit}>
              <Stack spacing={3}>
                <TextField 
                  label="Administrator Email" 
                  type="email" 
                  value={form.email} 
                  onChange={(e) => setForm({ ...form, email: e.target.value })} 
                  fullWidth 
                  required 
                />
                <TextField 
                  label="Password" 
                  type="password" 
                  value={form.password} 
                  onChange={(e) => setForm({ ...form, password: e.target.value })} 
                  fullWidth 
                  required 
                />
                <Button variant="contained" type="submit" size="large" fullWidth sx={{ py: 1.5, mt: 2 }}>
                  Log In
                </Button>
                
                {message && <Typography color="success.main" textAlign="center">{message}</Typography>}
                {error && <Typography color="error.main" textAlign="center">{error}</Typography>}
              </Stack>
            </form>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
