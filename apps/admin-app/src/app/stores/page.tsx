'use client';
import { useEffect, useState } from 'react';
import { 
  Container, Typography, Box, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Chip, Button, 
  CircularProgress, Stack, Alert, Snackbar
} from '@mui/material';
import { api } from '../../lib/api';
import RequireAuth from '../../components/RequireAuth';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';

export default function StoresPage() {
  const [stores, setStores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as any });

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    try {
      const { data } = await api.get('/admin/stores');
      setStores(data.data.items || []);
    } catch (err) {
      console.error('Failed to load stores', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await api.patch(`/admin/stores/${id}/approve`);
      setSnackbar({ open: true, message: 'Store approved successfully', severity: 'success' });
      loadStores();
    } catch (err) {
      setSnackbar({ open: true, message: 'Failed to approve store', severity: 'error' });
    }
  };

  const handleReject = async (id: string) => {
    if (!confirm('Are you sure you want to reject this store?')) return;
    try {
      await api.patch(`/admin/stores/${id}/reject`);
      setSnackbar({ open: true, message: 'Store rejected', severity: 'info' });
      loadStores();
    } catch (err) {
      setSnackbar({ open: true, message: 'Failed to reject store', severity: 'error' });
    }
  };

  return (
    <RequireAuth allowedRoles={['super_admin']} fallbackUrl="http://localhost:3000/login">
      <Container maxWidth="xl" sx={{ mt: 6, mb: 12 }}>
        <Box mb={6}>
          <Typography variant="h3" fontWeight={800} gutterBottom>
            Store Management
          </Typography>
          <Typography color="text.secondary">
            Review and manage all creator stores on the platform.
          </Typography>
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" p={8}><CircularProgress /></Box>
        ) : (
          <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 4, border: '1px solid #eaeaea', overflow: 'hidden' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f9fafb' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 800 }}>Store Info</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Category</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Sales/Orders</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 800 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stores.map((store) => (
                  <TableRow key={store._id} hover>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={800}>{store.name}</Typography>
                        <Typography variant="caption" color="text.secondary">Slug: {store.slug}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip label={store.category} size="small" variant="outlined" sx={{ fontWeight: 700 }} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={700}>₹{store.totalSales?.toLocaleString() || 0}</Typography>
                      <Typography variant="caption" color="text.secondary">{store.totalOrders || 0} orders</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={store.status.toUpperCase()} 
                        size="small"
                        color={store.status === 'active' ? 'success' : store.status === 'pending' ? 'warning' : 'error'}
                        sx={{ fontWeight: 900, fontSize: '0.65rem' }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      {store.status === 'pending' ? (
                        <Stack direction="row" spacing={1} justifyContent="flex-end">
                          <Button 
                            variant="contained" 
                            color="success" 
                            size="small" 
                            startIcon={<CheckCircleOutlineIcon />}
                            onClick={() => handleApprove(store._id)}
                            sx={{ borderRadius: 2, fontWeight: 700 }}
                          >
                            Approve
                          </Button>
                          <Button 
                            variant="outlined" 
                            color="error" 
                            size="small" 
                            startIcon={<HighlightOffIcon />}
                            onClick={() => handleReject(store._id)}
                            sx={{ borderRadius: 2, fontWeight: 700 }}
                          >
                            Reject
                          </Button>
                        </Stack>
                      ) : (
                        <Button variant="text" size="small" color="inherit">Manage</Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {stores.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 10 }}>
                      <Typography color="text.disabled">No stores to display.</Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        <Snackbar 
          open={snackbar.open} 
          autoHideDuration={4000} 
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert severity={snackbar.severity} sx={{ width: '100%', borderRadius: 3 }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </RequireAuth>
  );
}

