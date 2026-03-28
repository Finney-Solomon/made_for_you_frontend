'use client';
import { useEffect, useState } from 'react';
import { 
  Container, Typography, Box, Card, CardContent, 
  Stack, Chip, Divider, Button, CircularProgress, Grid
} from '@mui/material';
import { api } from '../../lib/api';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import Link from 'next/link';

const statusColors: any = {
  placed: 'default',
  confirmed: 'primary',
  processing: 'warning',
  shipped: 'info',
  delivered: 'success',
  cancelled: 'error'
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      try {
        const { data } = await api.get('/orders/me');
        setOrders(data.data.items || []);
      } catch (err) {
        console.error('Failed to load orders', err);
      } finally {
        setLoading(false);
      }
    }
    loadOrders();
  }, []);

  if (loading) return <Box p={6} display="flex" justifyContent="center" alignItems="center" minHeight="60vh"><CircularProgress /></Box>;

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 10 }}>
      <Box mb={4} display="flex" alignItems="center" gap={2}>
        <ShoppingBagIcon fontSize="large" color="primary" />
        <Typography variant="h3" fontWeight={800}>My Orders</Typography>
      </Box>

      {orders.length === 0 ? (
        <Card elevation={0} sx={{ border: '1px dashed #e0e0e0', textAlign: 'center', py: 10 }}>
          <ShoppingBagIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
          <Typography variant="h5" color="text.secondary" gutterBottom>No orders found</Typography>
          <Button variant="contained" component={Link} href="/" sx={{ mt: 2 }}>Start Shopping</Button>
        </Card>
      ) : (
        <Stack spacing={4}>
          {orders.map((order) => (
            <Card key={order._id} elevation={0} sx={{ border: '1px solid #eaeaea', borderRadius: 4, overflow: 'hidden' }}>
              <Box sx={{ p: 2, bgcolor: '#f9fafb', borderBottom: '1px solid #eaeaea', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                <Stack direction="row" spacing={4}>
                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={800}>ORDER PLACED</Typography>
                    <Typography variant="body2">{new Date(order.createdAt).toLocaleDateString()}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={800}>TOTAL</Typography>
                    <Typography variant="body2" fontWeight={800}>₹{order.totalAmount.toLocaleString()}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={800}>SHIP TO</Typography>
                    <Typography variant="body2">{order.shippingAddress.fullName}</Typography>
                  </Box>
                </Stack>
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight={800} display="block" align="right">ORDER # {order.orderNumber}</Typography>
                  <Chip 
                    label={order.status.toUpperCase()} 
                    color={statusColors[order.status]} 
                    size="small" 
                    sx={{ mt: 0.5, fontWeight: 900, fontSize: '0.65rem' }} 
                  />
                </Box>
              </Box>
              
              <CardContent sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={8}>
                    <Stack spacing={3}>
                      {order.items.map((item: any, i: number) => (
                        <Box key={i} display="flex" gap={3}>
                          <Box 
                            component="img" 
                            src={item.imageSnapshot} 
                            sx={{ width: 80, height: 80, borderRadius: 2, objectFit: 'cover', border: '1px solid #f0f0f0' }} 
                          />
                          <Box>
                            <Typography variant="h6" fontWeight="bold" gutterBottom>{item.titleSnapshot}</Typography>
                            <Typography variant="body2" color="text.secondary">Quantity: {item.quantity}</Typography>
                            <Typography variant="body2" fontWeight={700} color="primary.main">₹{item.priceSnapshot.toLocaleString()}</Typography>
                          </Box>
                        </Box>
                      ))}
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={4} sx={{ borderLeft: { md: '1px solid #eee' }, pl: { md: 4 } }}>
                    <Typography variant="subtitle2" fontWeight={800} mb={2} display="flex" alignItems="center" gap={1}>
                      <LocalShippingIcon fontSize="small" /> Delivery Status
                    </Typography>
                    {order.status === 'delivered' ? (
                      <Typography variant="body2" color="success.main" fontWeight={700}>Delivered successfully</Typography>
                    ) : (
                      <Typography variant="body2">Expected within 5-7 business days of shipping.</Typography>
                    )}
                    <Button variant="outlined" fullWidth size="small" sx={{ mt: 3 }}>Track Package</Button>
                    <Button variant="text" fullWidth size="small" sx={{ mt: 1 }}>Write a Review</Button>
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
