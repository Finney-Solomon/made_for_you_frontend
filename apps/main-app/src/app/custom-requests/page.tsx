'use client';
import { useEffect, useState } from 'react';
import { 
  Container, Typography, Box, Card, CardContent, 
  Stack, Chip, Divider, Button, CircularProgress, Grid, Paper
} from '@mui/material';
import { api } from '../../lib/api';
import AssignmentIcon from '@mui/icons-material/Assignment';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import Link from 'next/link';

const statusColors: any = {
  new: 'primary',
  quoted: 'info',
  accepted: 'success',
  in_progress: 'warning',
  completed: 'success',
  rejected: 'error'
};

export default function MyCustomRequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRequests() {
      try {
        const { data } = await api.get('/custom-requests/me');
        setRequests(data.data.items || []);
      } catch (err) {
        console.error('Failed to load custom requests', err);
      } finally {
        setLoading(false);
      }
    }
    loadRequests();
  }, []);

  const handleAcceptQuote = async (id: string) => {
    try {
      await api.patch(`/custom-requests/${id}/status`, { status: 'accepted' });
      setRequests(requests.map(r => r._id === id ? { ...r, status: 'accepted' } : r));
    } catch (err) {
      alert('Failed to accept quote');
    }
  };

  if (loading) return <Box p={6} display="flex" justifyContent="center" alignItems="center" minHeight="60vh"><CircularProgress /></Box>;

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 10 }}>
      <Box mb={4} display="flex" alignItems="center" gap={2}>
        <AssignmentIcon fontSize="large" color="primary" />
        <Typography variant="h3" fontWeight={800}>Custom Requests</Typography>
      </Box>

      {requests.length === 0 ? (
        <Card elevation={0} sx={{ border: '1px dashed #e0e0e0', textAlign: 'center', py: 10 }}>
          <AssignmentIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
          <Typography variant="h5" color="text.secondary" gutterBottom>No requests found</Typography>
          <Typography variant="body2" color="text.disabled" mb={4}>Submit a personalization request on any store page to get started.</Typography>
          <Button variant="contained" component={Link} href="/" sx={{ mt: 2 }}>Browse Stores</Button>
        </Card>
      ) : (
        <Stack spacing={4}>
          {requests.map((request) => (
            <Card key={request._id} elevation={0} sx={{ border: '1px solid #eaeaea', borderRadius: 4, overflow: 'hidden' }}>
              <Box sx={{ p: 2, bgcolor: '#f9fafb', borderBottom: '1px solid #eaeaea', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                <Typography variant="body2" fontWeight={800} color="text.secondary">REQUESTED ON {new Date(request.createdAt).toLocaleDateString()}</Typography>
                <Chip 
                  label={request.status.replace('_', ' ').toUpperCase()} 
                  color={statusColors[request.status]} 
                  size="small" 
                  sx={{ fontWeight: 900, fontSize: '0.65rem' }} 
                />
              </Box>
              
              <CardContent sx={{ p: 3 }}>
                <Grid container spacing={4}>
                  <Grid size={{ xs: 12, md: 8 }}>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>{request.title}</Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>{request.description}</Typography>
                    
                    {request.status === 'quoted' && (
                      <Box sx={{ p: 2, bgcolor: '#f0f9f8', borderRadius: 2, border: '1px solid #1c7b6d20', mt: 3 }}>
                         <Typography variant="subtitle2" fontWeight={800} color="primary.main" gutterBottom>CREATOR QUOTE</Typography>
                         <Typography variant="h5" fontWeight={800} gutterBottom>₹{request.quotedPrice?.toLocaleString()}</Typography>
                         <Typography variant="body2" color="text.secondary" paragraph>{request.quoteNotes || 'The creator has sent you a quote for your request.'}</Typography>
                         <Button variant="contained" size="small" onClick={() => handleAcceptQuote(request._id)}>Accept & Pay</Button>
                      </Box>
                    )}

                    {request.personalizationText && (
                      <Box mt={3}>
                        <Typography variant="caption" fontWeight={900} color="text.secondary">MY PERSONALIZATION TEXT</Typography>
                        <Paper variant="outlined" sx={{ p: 2, mt: 1, borderRadius: 2, bgcolor: '#fafafa', borderStyle: 'dashed' }}>
                          <Typography variant="body1" fontStyle="italic">"{request.personalizationText}"</Typography>
                        </Paper>
                      </Box>
                    )}
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Stack spacing={2}>
                      <Box sx={{ p: 2, bgcolor: '#fdfdfd', borderRadius: 2, border: '1px solid #eee' }}>
                         <Typography variant="subtitle2" fontWeight={800} mb={1} display="flex" alignItems="center" gap={1}>
                          <AttachMoneyIcon fontSize="small" color="primary" /> My Budget: ₹{request.budget?.toLocaleString() || 'N/A'}
                        </Typography>
                        <Typography variant="subtitle2" fontWeight={800} display="flex" alignItems="center" gap={1}>
                          <AccessTimeIcon fontSize="small" color="primary" /> Expected: {request.expectedDate ? new Date(request.expectedDate).toLocaleDateString() : 'N/A'}
                        </Typography>
                      </Box>

                      {request.referenceImage && (
                        <Box>
                          <Typography variant="caption" fontWeight={900} color="text.secondary" display="block" mb={1}>REFERENCE IMAGE</Typography>
                          <Box 
                            component="img" 
                            src={request.referenceImage} 
                            sx={{ width: '100%', borderRadius: 2, border: '1px solid #eee' }} 
                          />
                        </Box>
                      )}
                    </Stack>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Container>
  );
}
