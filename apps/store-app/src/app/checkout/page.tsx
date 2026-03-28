'use client';
import { useState } from 'react';
import { Card, CardContent, Typography, TextField, Button, Stack, Container, Box, Grid } from '@mui/material';
import { api } from '../../lib/api';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

export default function CheckoutPage() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const { data } = await api.post('/orders/checkout', { shippingAddress });
      setSuccess(true);
      setMessage(data.message || 'Order placed successfully!');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Container maxWidth="sm" sx={{ mt: 10, textAlign: 'center' }}>
        <CheckCircleOutlineIcon color="success" sx={{ fontSize: 80, mb: 3 }} />
        <Typography variant="h3" fontWeight={800} gutterBottom>Order Confirmed!</Typography>
        <Typography variant="h6" color="text.secondary" mb={4}>{message}</Typography>
        <Button variant="contained" component="a" href="/">Return to Storefront</Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 10 }}>
      <Box sx={{ mb: 6, display: 'flex', alignItems: 'center', gap: 2 }}>
        <LocalShippingOutlinedIcon fontSize="large" color="primary" />
        <Typography variant="h3" fontWeight={800}>Checkout</Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card elevation={2} sx={{ borderRadius: 3 }}>
             <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom mb={3}>Shipping Address</Typography>
              <form id="checkout-form" onSubmit={submit}>
                <Stack spacing={3}>
                  <Box display="flex" gap={3}>
                    <TextField fullWidth required label="Full Name" name="fullName" value={shippingAddress.fullName} onChange={handleChange} />
                    <TextField fullWidth required label="Phone Number" name="phone" value={shippingAddress.phone} onChange={handleChange} />
                  </Box>
                  <TextField fullWidth required label="Address Line 1" name="line1" value={shippingAddress.line1} onChange={handleChange} />
                  <TextField fullWidth label="Address Line 2 (Optional)" name="line2" value={shippingAddress.line2} onChange={handleChange} />
                  <Box display="flex" gap={3}>
                    <TextField fullWidth required label="City" name="city" value={shippingAddress.city} onChange={handleChange} />
                    <TextField fullWidth required label="State" name="state" value={shippingAddress.state} onChange={handleChange} />
                  </Box>
                  <Box display="flex" gap={3}>
                    <TextField fullWidth required label="PIN Code" name="pincode" value={shippingAddress.pincode} onChange={handleChange} />
                    <TextField fullWidth required label="Country" name="country" value={shippingAddress.country} onChange={handleChange} />
                  </Box>
                </Stack>
              </form>
             </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card elevation={3} sx={{ borderRadius: 3, position: 'sticky', top: 20 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom mb={3}>Summary</Typography>
              <Typography color="text.secondary" paragraph>
                Please ensure all your shipping details are accurate prior to finalizing your order.
              </Typography>
              <Button 
                type="submit" 
                form="checkout-form" 
                variant="contained" 
                size="large" 
                fullWidth 
                disabled={loading}
                sx={{ py: 1.5, mt: 2 }}
              >
                {loading ? 'Processing...' : 'Place Order'}
              </Button>
              {error && <Typography color="error" mt={2} textAlign="center">{error}</Typography>}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
