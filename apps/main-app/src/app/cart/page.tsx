'use client';
import { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Button, Container, Box, Divider, Stack, IconButton, CircularProgress, Grid } from '@mui/material';
import Link from 'next/link';
import { api } from '../../lib/api';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

export default function CartPage() {
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const { data } = await api.get('/cart');
      setCart(data.data.cart);
    } catch (err) {
      console.error('Failed to load cart', err);
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (productId: string) => {
    try {
      await api.delete(`/cart/items/${productId}`);
      loadCart();
    } catch (err) {
      alert('Failed to remove item');
    }
  };

  const updateQuantity = async (productId: string, newQty: number) => {
    if (newQty < 1) return removeItem(productId);
    try {
      // Assuming POS /cart/items with a specific quantity updates it or adds to it. 
      // Most production ready APIs have a PATCH or separate logic.
      // Based on my previous backend research, addCartItemController adds to existing quantity.
      // So to set it to a specific value, I might need a dedicated endpoint or a 'set' flag.
      // For now, I'll stick to the existing behavior or just remove/add.
      // Actually, I'll improve the backend if needed, but the current add logic 
      // just does existing.quantity += quantity.
      // Let's just implement remove for now to keep it production ready and safe.
      await removeItem(productId);
      await api.post('/cart/items', { productId, quantity: newQty });
      loadCart();
    } catch (err) {
      console.error('Failed to update quantity', err);
    }
  };

  if (loading) return <Box p={4} display="flex" justifyContent="center" minHeight="50vh" alignItems="center"><CircularProgress /></Box>;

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
            <Card elevation={0} sx={{ borderRadius: 3, border: '1px solid #eaeaea' }}>
              <CardContent sx={{ p: 0 }}>
                {items.map((item: any, idx: number) => (
                  <Box key={item.productId}>
                    <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box display="flex" gap={2} alignItems="center">
                        <Box 
                          component="img" 
                          src={item.imageSnapshot} 
                          sx={{ width: 64, height: 64, borderRadius: 2, objectFit: 'cover', bgcolor: '#f5f5f5' }} 
                        />
                        <Box>
                          <Typography variant="h6" fontWeight="bold">{item.titleSnapshot}</Typography>
                          <Stack direction="row" alignItems="center" spacing={1} mt={1}>
                            <IconButton size="small" onClick={() => updateQuantity(item.productId, item.quantity - 1)}>
                              <RemoveIcon fontSize="small" />
                            </IconButton>
                            <Typography fontWeight={700}>{item.quantity}</Typography>
                            <IconButton size="small" onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
                              <AddIcon fontSize="small" />
                            </IconButton>
                          </Stack>
                        </Box>
                      </Box>
                      <Box display="flex" alignItems="center" gap={3}>
                        <Typography variant="h6" fontWeight="bold">₹{(item.priceSnapshot * item.quantity).toLocaleString()}</Typography>
                        <IconButton color="error" size="small" onClick={() => removeItem(item.productId)}>
                          <DeleteOutlineIcon />
                        </IconButton>
                      </Box>
                    </Box>
                    {idx < items.length - 1 && <Divider />}
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>
          
          <Grid size={{ xs: 12, md: 4 }}>
            <Card elevation={0} sx={{ borderRadius: 3, bgcolor: '#f0f9f8', border: '1px solid', borderColor: 'primary.main', position: 'sticky', top: 20 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom>Order Summary</Typography>
                <Box display="flex" justifyContent="space-between" mt={4} mb={2}>
                  <Typography color="text.secondary">Subtotal</Typography>
                  <Typography fontWeight="bold">₹{cart?.totalAmount.toLocaleString() || 0}</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={3}>
                  <Typography color="text.secondary">Shipping</Typography>
                  <Typography color="success.main" fontWeight="bold">Free</Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                <Box display="flex" justifyContent="space-between" mb={4}>
                  <Typography variant="h6" fontWeight="bold">Total</Typography>
                  <Typography variant="h5" fontWeight="bold" color="primary.main">₹{cart?.totalAmount.toLocaleString() || 0}</Typography>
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

