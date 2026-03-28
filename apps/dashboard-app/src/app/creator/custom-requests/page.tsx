'use client';
import { useEffect, useState } from 'react';
import { 
  Card, CardContent, Typography, Box, Chip, 
  IconButton, Stack, CircularProgress, Button, Menu, MenuItem,
  Divider, Grid, Paper, Tooltip, Container
} from '@mui/material';
import { api } from '../../../lib/api';
import AssignmentIcon from '@mui/icons-material/Assignment';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PersonIcon from '@mui/icons-material/Person';
import CreatorOnboarding from '../../../components/CreatorOnboarding';

const statusColors: any = {
  new: 'primary',
  quoted: 'info',
  accepted: 'success',
  in_progress: 'warning',
  completed: 'success',
  rejected: 'error'
};

export default function CreatorCustomRequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const { data } = await api.get('/custom-requests/me');
      setRequests(data.data.items || []);
    } catch (err) {
      console.error('Failed to load custom requests', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus: string) => {
    if (!selectedRequest) return;
    try {
      await api.patch(`/custom-requests/${selectedRequest._id}/status`, { status: newStatus });
      setRequests(requests.map(r => r._id === selectedRequest._id ? { ...r, status: newStatus } : r));
      handleClose();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>, request: any) => {
    setAnchorEl(event.currentTarget);
    setSelectedRequest(request);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSelectedRequest(null);
  };

  if (loading) return <Box p={6} display="flex" justifyContent="center"><CircularProgress /></Box>;

  return (
    <CreatorOnboarding>
      <Container maxWidth="lg" sx={{ mt: 6, mb: 10 }}>
        <Box mb={4}>
          <Typography variant="h4" fontWeight={800} gutterBottom>
            Custom Requests
          </Typography>
          <Typography color="text.secondary">
            Review and respond to personalization requests from your customers.
          </Typography>
        </Box>

        {requests.length === 0 ? (
          <Card elevation={0} sx={{ border: '1px dashed #e0e0e0', textAlign: 'center', py: 10 }}>
            <AssignmentIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h5" color="text.secondary">No requests found</Typography>
            <Typography variant="body2" color="text.disabled">Customer personalization inquiries will appear here.</Typography>
          </Card>
        ) : (
          <Stack spacing={3}>
            {requests.map((request) => (
              <Card key={request._id} elevation={0} sx={{ border: '1px solid #eaeaea', borderRadius: 3, overflow: 'hidden' }}>
                <Box sx={{ p: 2, bgcolor: '#f9fafb', borderBottom: '1px solid #eaeaea', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Stack direction="row" spacing={3} alignItems="center">
                    <Box>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>REQUEST DATE</Typography>
                      <Typography variant="body2">{new Date(request.createdAt).toLocaleDateString()}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>BUDGET</Typography>
                      <Typography variant="body2" fontWeight={800}>₹{request.budget?.toLocaleString() || 'N/A'}</Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Chip 
                      label={request.status.replace('_', ' ').toUpperCase()} 
                      color={statusColors[request.status]} 
                      size="small" 
                      sx={{ fontWeight: 800, fontSize: '0.65rem' }} 
                    />
                    <IconButton onClick={(e) => handleClick(e, request)} size="small">
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </Box>
                
                <CardContent sx={{ p: 3 }}>
                  <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 8 }}>
                      <Typography variant="h6" fontWeight={800} gutterBottom>{request.title}</Typography>
                      <Typography variant="body2" color="text.secondary" paragraph>
                        {request.description}
                      </Typography>
                      
                      {request.personalizationText && (
                        <Box sx={{ p: 2, borderRadius: 2, bgcolor: '#f0f9f8', border: '1px dashed', borderColor: 'primary.main', position: 'relative' }}>
                          <Typography variant="caption" color="primary.main" fontWeight={900} sx={{ position: 'absolute', top: -10, left: 10, bgcolor: '#fff', px: 1 }}>
                            PERSONALIZATION TEXT
                          </Typography>
                          <Typography variant="body1" fontWeight={600} fontStyle="italic">"{request.personalizationText}"</Typography>
                        </Box>
                      )}
                    </Grid>
                    
                    <Grid size={{ xs: 12, md: 4 }}>
                      <Stack spacing={2}>
                        <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: '#fafafa' }}>
                          <Typography variant="subtitle2" fontWeight={800} gutterBottom display="flex" alignItems="center" gap={1}>
                            <AccessTimeIcon fontSize="small" color="action" /> Timeline
                          </Typography>
                          <Typography variant="body2">
                            {request.expectedDate ? `Needed by: ${new Date(request.expectedDate).toLocaleDateString()}` : 'No specific date provided'}
                          </Typography>
                        </Paper>

                        {request.referenceImage && (
                          <Box>
                            <Typography variant="subtitle2" fontWeight={800} gutterBottom>Reference Image</Typography>
                            <Box 
                              component="img" 
                              src={request.referenceImage} 
                              sx={{ width: '100%', height: 120, borderRadius: 2, objectFit: 'cover', border: '1px solid #eaeaea' }} 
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

        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
          <MenuItem onClick={() => handleStatusUpdate('quoted')}>Send Quote</MenuItem>
          <MenuItem onClick={() => handleStatusUpdate('accepted')}>Accept Request</MenuItem>
          <MenuItem onClick={() => handleStatusUpdate('in_progress')}>Mark as In Progress</MenuItem>
          <MenuItem onClick={() => handleStatusUpdate('completed')}>Mark as Completed</MenuItem>
          <Divider />
          <MenuItem onClick={() => handleStatusUpdate('rejected')} sx={{ color: 'error.main' }}>Reject Request</MenuItem>
        </Menu>
      </Container>
    </CreatorOnboarding>
  );
}

