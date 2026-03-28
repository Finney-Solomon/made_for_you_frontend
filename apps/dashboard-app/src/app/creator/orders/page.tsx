'use client';
import { useEffect, useState } from 'react';
import { 
  Card, CardContent, Typography, Box, Table, TableBody, 
  TableCell, TableContainer, TableHead, TableRow, Paper, Chip, 
  IconButton, Stack, CircularProgress, Button, Menu, MenuItem,
  Divider, Grid, Container
} from '@mui/material';
import { api } from '../../../lib/api';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CreatorOnboarding from '../../../components/CreatorOnboarding';

const statusColors: any = {
  placed: 'default',
  confirmed: 'primary',
  processing: 'warning',
  shipped: 'info',
  delivered: 'success',
  cancelled: 'error'
};

export default function CreatorOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const { data } = await api.get('/orders/me');
      setOrders(data.data.items || []);
    } catch (err) {
      console.error('Failed to load orders', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus: string) => {
    if (!selectedOrder) return;
    try {
      await api.patch(`/orders/${selectedOrder._id}/status`, { status: newStatus });
      setOrders(orders.map(o => o._id === selectedOrder._id ? { ...o, status: newStatus } : o));
      handleClose();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>, order: any) => {
    setAnchorEl(event.currentTarget);
    setSelectedOrder(order);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSelectedOrder(null);
  };

  if (loading) return <Box p={6} display="flex" justifyContent="center"><CircularProgress /></Box>;

  return (
    <CreatorOnboarding>
      <Container maxWidth="lg" sx={{ mt: 6, mb: 10 }}>
        <Box mb={4}>
          <Typography variant="h4" fontWeight={800} gutterBottom>
            Order Fulfillment
          </Typography>
          <Typography color="text.secondary">
            Track and manage orders from your customers.
          </Typography>
        </Box>

        {orders.length === 0 ? (
          <Card elevation={0} sx={{ border: '1px dashed #e0e0e0', textAlign: 'center', py: 10 }}>
            <ShoppingBagIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h5" color="text.secondary">No orders yet</Typography>
            <Typography variant="body2" color="text.disabled">When customers buy your products, they will appear here.</Typography>
          </Card>
        ) : (
          <Stack spacing={3}>
            {orders.map((order) => (
              <Card key={order._id} elevation={0} sx={{ border: '1px solid #eaeaea', borderRadius: 3, overflow: 'hidden' }}>
                <Box sx={{ p: 2, bgcolor: '#f9fafb', borderBottom: '1px solid #eaeaea', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Stack direction="row" spacing={3} alignItems="center" flexWrap="wrap">
                    <Box>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>ORDER ID</Typography>
                      <Typography variant="body2" fontWeight={800}>{order.orderNumber}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>PLACED ON</Typography>
                      <Typography variant="body2">{new Date(order.createdAt).toLocaleDateString()}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>TOTAL</Typography>
                      <Typography variant="body2" fontWeight={800}>₹{order.totalAmount.toLocaleString()}</Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Chip 
                      label={order.status.toUpperCase()} 
                      color={statusColors[order.status]} 
                      size="small" 
                      sx={{ fontWeight: 800, fontSize: '0.65rem' }} 
                    />
                    <IconButton onClick={(e) => handleClick(e, order)} size="small">
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </Box>
                
                <CardContent sx={{ p: 3 }}>
                  <Grid container spacing={4}>
                    <Grid size={{ xs: 12, md: 8 }}>
                      <Typography variant="subtitle2" fontWeight={800} gutterBottom>Items</Typography>
                      <Stack spacing={2}>
                        {order.items.map((item: any, i: number) => (
                          <Box key={i} display="flex" gap={2} alignItems="center">
                            <Box 
                              component="img" 
                              src={item.imageSnapshot} 
                              sx={{ width: 40, height: 40, borderRadius: 1, objectFit: 'cover', bgcolor: '#f0f0f0' }} 
                            />
                            <Box sx={{ flexGrow: 1 }}>
                              <Typography variant="body2" fontWeight={600}>{item.titleSnapshot}</Typography>
                              <Typography variant="caption" color="text.secondary">Qty: {item.quantity} × ₹{item.priceSnapshot}</Typography>
                            </Box>
                          </Box>
                        ))}
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                      <Box sx={{ p: 2, bgcolor: '#f0f9f8', borderRadius: 2, border: '1px solid #1c7b6d20' }}>
                        <Typography variant="subtitle2" fontWeight={800} mb={1} display="flex" alignItems="center" gap={1}>
                          <LocalShippingIcon fontSize="small" /> Shipping Details
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>{order.shippingAddress.fullName}</Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                          {order.shippingAddress.line1}, {order.shippingAddress.line2 && order.shippingAddress.line2 + ','}
                          <br />
                          {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                          <br />
                          Phone: {order.shippingAddress.phone}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            ))}
          </Stack>
        )}

        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
          <MenuItem onClick={() => handleStatusUpdate('confirmed')}>Confirm Order</MenuItem>
          <MenuItem onClick={() => handleStatusUpdate('processing')}>Start Processing</MenuItem>
          <MenuItem onClick={() => handleStatusUpdate('shipped')}>Mark as Shipped</MenuItem>
          <MenuItem onClick={() => handleStatusUpdate('delivered')}>Mark as Delivered</MenuItem>
          <Divider />
          <MenuItem onClick={() => handleStatusUpdate('cancelled')} sx={{ color: 'error.main' }}>Cancel Order</MenuItem>
        </Menu>
      </Container>
    </CreatorOnboarding>
  );
}


