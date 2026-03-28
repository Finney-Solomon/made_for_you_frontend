'use client';
import { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Button, Container, Box, Divider, Stack, IconButton, CircularProgress, Grid } from '@mui/material';
import Link from 'next/link';
import { api } from '../../lib/api';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

export default function CartPage() {
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/cart')
      .then((res) => setCart(res.data.data.cart))
      .catch((err) => console.error('Failed to load cart', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Box p={4} display="flex" justifyContent="center"><CircularProgress /></Box>;

  const items = cart?.items || [];

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 10 }}>
      <Typography variant="h3" fontWeight={800} gutterBottom display="flex" alignItems="center" gap={2}>
        <ShoppingBagOutlinedIcon fontSize="large" color="primary" /> Your Cart
      </Typography>

      {items.length === 0 ? (
        <Card elevation={0} sx={{ border: '1px dashed #e0e0e0', textAlign: 'center', py: 8, mt: 4 }}>
          <ShoppingBagOutlinedIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
          <Typography variant="h5" color="text.secondary" gutterBottom>Your cart is empty</Typography>
          <Button variant="contained" component={Link} href="/" sx={{ mt: 2 }}>Continue Shopping</Button>
        </Card>
      ) : (
        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 0 }}>
                {items.map((item: any, idx: number) => (
                  <Box key={item.productId}>
                    <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box>
                        <Typography variant="h6" fontWeight="bold">{item.titleSnapshot}</Typography>
                        <Typography variant="body2" color="text.secondary">Qty: {item.quantity}</Typography>
                      </Box>
                      <Box display="flex" alignItems="center" gap={3}>
                        <Typography variant="h6" fontWeight="bold">₹{item.priceSnapshot * item.quantity}</Typography>
                        <IconButton color="error" size="small"><DeleteOutlineIcon /></IconButton>
                      </Box>
                    </Box>
                    {idx < items.length - 1 && <Divider />}
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>
          
          <Grid size={{ xs: 12, md: 4 }}>
            <Card elevation={3} sx={{ borderRadius: 3, bgcolor: 'primary.50' }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom>Order Summary</Typography>
                <Box display="flex" justifyContent="space-between" mt={4} mb={2}>
                  <Typography color="text.secondary">Subtotal</Typography>
                  <Typography fontWeight="bold">₹{cart?.totalAmount || 0}</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={3}>
                  <Typography color="text.secondary">Shipping</Typography>
                  <Typography color="success.main" fontWeight="bold">Free</Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                <Box display="flex" justifyContent="space-between" mb={4}>
                  <Typography variant="h6" fontWeight="bold">Total</Typography>
                  <Typography variant="h5" fontWeight="bold" color="primary.main">₹{cart?.totalAmount || 0}</Typography>
                </Box>
                <Button component={Link} href="/checkout" variant="contained" size="large" fullWidth sx={{ py: 1.5 }}>
                  Proceed to Checkout
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Container>
  );
}
