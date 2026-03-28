'use client';
import { useState } from 'react';
import { Card, CardContent, TextField, Button, Typography, Stack, Container, Box } from '@mui/material';
import { api } from '../../lib/api';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { fetchSession } from '../../redux/store';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const dispatch: any = useDispatch();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const { data } = await api.post('/auth/signup', form);
      setMessage(data.message);
      // login automatically using the stored cookie that signup might set or we need to login
      // Actually /auth/signup usually logs in, let's fetchSession just in case.
      await dispatch(fetchSession());
      setTimeout(() => router.push('/login'), 1500); // Redirect to login as safer fallback
    } catch (err: any) {
      setError(err.response?.data?.error || 'Signup failed');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8 }}>
        <Card elevation={3}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h4" gutterBottom fontWeight="bold" textAlign="center">
              Create an Account
            </Typography>
            <Typography variant="body2" color="text.secondary" textAlign="center" mb={4}>
              Join MadeForYou to explore or sell custom products
            </Typography>

            <form onSubmit={submit}>
              <Stack spacing={3}>
                <TextField 
                  label="Name" 
                  value={form.name} 
                  onChange={(e) => setForm({ ...form, name: e.target.value })} 
                  fullWidth 
                  required 
                />
                <TextField 
                  label="Email" 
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
                <Button variant="contained" type="submit" size="large" fullWidth>
                  Sign Up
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
