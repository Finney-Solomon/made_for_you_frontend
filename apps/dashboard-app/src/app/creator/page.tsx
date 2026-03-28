'use client';
import { useEffect, useState } from 'react';
import { Typography, Card, CardContent, Grid, Button, Box, CircularProgress, Chip, Stack } from '@mui/material';
import Link from 'next/link';
import { api } from '../../lib/api';
import RequireAuth from '../../components/RequireAuth';
import CreatorOnboarding from '../../components/CreatorOnboarding';
import { Container } from '@mui/material';

export default function CreatorDashboard() {
  const [store, setStore] = useState<any>(null);
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const storeRes = await api.get('/stores/me/current');
        setStore(storeRes.data.data);
        
        try {
          const reqRes = await api.get('/custom-requests/me');
          setRequests(reqRes.data.data.items || []);
        } catch (reqErr) {
          console.error('Failed to load custom requests', reqErr);
        }
      } catch (err) {
        console.error('Failed to load store data', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <Box p={4} display="flex" justifyContent="center"><CircularProgress /></Box>;
  
  return (
    <RequireAuth allowedRoles={['creator', 'user']} fallbackUrl="http://localhost:3000/login">
      <CreatorOnboarding>
        <Container maxWidth="lg" sx={{ mt: 6, mb: 12 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6 }}>
            <Typography variant="h3" fontWeight={800}>Dashboard</Typography>
            <Button variant="contained" component={Link} href="/creator/products/new" disableElevation sx={{ borderRadius: 2, px: 4, py: 1.5, fontWeight: 700 }}>
              Add New Product
            </Button>
          </Box>
          
          <Grid container spacing={4} sx={{ mb: 8 }}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Card elevation={0} sx={{ borderRadius: 4, border: '1px solid #eaeaea', height: '100%', p: 1 }}>
                <CardContent>
                  <Typography color="text.secondary" fontWeight={700} gutterBottom textTransform="uppercase" fontSize="0.8rem" letterSpacing={1}>Store Status</Typography>
                  <Box mt={2} mb={1}>
                    <Chip label={store?.status?.toUpperCase()} color={store?.status === 'active' ? 'success' : 'warning'} sx={{ fontWeight: 900 }} />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, md: 8 }}>
              <Card elevation={0} sx={{ borderRadius: 4, border: '1px solid #eaeaea', height: '100%', p: 1 }}>
                <CardContent>
                  <Typography color="text.secondary" fontWeight={700} gutterBottom textTransform="uppercase" fontSize="0.8rem" letterSpacing={1}>Store Profile</Typography>
                  <Typography variant="h4" fontWeight={800} mt={1}>{store?.name}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1.5, fontSize: '1.1rem' }}>{store?.description}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Typography variant="h4" fontWeight={800} gutterBottom mb={4}>Recent Custom Requests</Typography>
          {requests.length === 0 ? (
             <Card variant="outlined" sx={{ p: 4, textAlign: 'center', borderRadius: 4, borderStyle: 'dashed' }}>
                <Typography color="text.disabled">No custom requests yet.</Typography>
             </Card>
          ) : (
            <Stack spacing={3}>
              {requests.map((req: any) => (
                <Card key={req._id} elevation={0} sx={{ borderRadius: 4, border: '1px solid #eaeaea', transition: '0.2s', '&:hover': { borderColor: 'primary.main', transform: 'translateX(4px)' } }}>
                  <CardContent sx={{ p: 4 }}>
                    <Box display="flex" justifyContent="space-between" mb={2}>
                      <Typography variant="h5" fontWeight={700}>{req.title}</Typography>
                      <Chip label={req.status} color={req.status === 'new' ? 'primary' : 'default'} sx={{ fontWeight: 600 }} />
                    </Box>
                    <Typography color="text.secondary" sx={{ fontSize: '1.05rem', mb: 3 }}>{req.description}</Typography>
                    
                    <Box display="flex" gap={4} p={2} bgcolor="#f9f9f9" borderRadius={2}>
                      <Box>
                        <Typography variant="caption" color="text.secondary" textTransform="uppercase" fontWeight={700}>Budget</Typography>
                        <Typography variant="h6" color="primary.main" fontWeight={800}>₹{req.budget}</Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" textTransform="uppercase" fontWeight={700}>Needed By</Typography>
                        <Typography variant="h6" fontWeight={800}>{new Date(req.expectedDate).toLocaleDateString()}</Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          )}
        </Container>
      </CreatorOnboarding>
    </RequireAuth>
  );
}

