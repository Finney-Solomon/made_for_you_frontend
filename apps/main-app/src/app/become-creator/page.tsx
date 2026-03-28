'use client';
import { useState } from 'react';
import { Card, CardContent, TextField, Button, Typography, Stack, Container, Box } from '@mui/material';
import { api } from '../../lib/api';

export default function BecomeCreatorPage() {
  const [form, setForm] = useState({
    storeName: '',
    slug: '',
    category: '',
    description: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const { data } = await api.post('/creator/apply', form);
      setMessage(data.message || 'Application submitted successfully. We will review it shortly!');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to submit application.');
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 6, mb: 10 }}>
        <Typography variant="h3" fontWeight={800} textAlign="center" gutterBottom>
          Open Your Store
        </Typography>
        <Typography variant="h6" color="text.secondary" textAlign="center" mb={6}>
          Join the MadeForYou creator community and start selling personalized products globally.
        </Typography>

        <Card elevation={4} sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <form onSubmit={submit}>
              <Stack spacing={4}>
                <Box>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>Store Detail</Typography>
                  <Stack spacing={3}>
                    <TextField 
                      label="Store Name" 
                      placeholder="e.g. My Custom Gifts"
                      value={form.storeName} 
                      onChange={(e) => setForm({ ...form, storeName: e.target.value })} 
                      fullWidth 
                      required 
                    />
                    <TextField 
                      label="Store URL Slug" 
                      placeholder="e.g. my-custom-gifts"
                      value={form.slug} 
                      onChange={(e) => setForm({ ...form, slug: e.target.value })} 
                      fullWidth 
                      required 
                      helperText="This will be used for your store link (e.g. madeforyou.local/my-custom-gifts)"
                    />
                    <TextField 
                      label="Category" 
                      placeholder="e.g. gifts, clothing, art"
                      value={form.category} 
                      onChange={(e) => setForm({ ...form, category: e.target.value })} 
                      fullWidth 
                      required 
                    />
                  </Stack>
                </Box>
                
                <Box>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>About Your Work</Typography>
                  <TextField 
                    label="Description" 
                    placeholder="Tell us what you make and who it's for..."
                    multiline 
                    minRows={4} 
                    value={form.description} 
                    onChange={(e) => setForm({ ...form, description: e.target.value })} 
                    fullWidth 
                    required 
                  />
                </Box>

                <Button variant="contained" size="large" type="submit" sx={{ py: 1.5, fontSize: '1.1rem' }}>
                  Submit Creator Application
                </Button>
                
                {message && (
                  <Card sx={{ bgcolor: 'success.light', color: 'success.contrastText', p: 2 }}>
                    <Typography>{message}</Typography>
                  </Card>
                )}
                {error && (
                  <Card sx={{ bgcolor: 'error.light', color: 'error.contrastText', p: 2 }}>
                    <Typography>{error}</Typography>
                  </Card>
                )}
              </Stack>
            </form>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
