'use client';
import { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Button, Stack, Container, Box, CardMedia, Chip, Divider, Snackbar, Alert, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import { api } from '../../../../lib/api';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string; productId: string }> }) {
  const [product, setProduct] = useState<any>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [customOpen, setCustomOpen] = useState(false);
  const [customForm, setCustomForm] = useState({ title: '', description: '', personalizationText: '', budget: '', expectedDate: '' });

  useEffect(() => {
    params.then(({ productId }) => {
      api.get(`/products/${productId}`).then((res) => setProduct(res.data.data.product));
    });
  }, [params]);

  const addToCart = async () => {
    try {
      await api.post('/cart/items', { productId: product._id, quantity: 1 });
      setMessage('Added to cart successfully!');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to add to cart');
    }
  };

  const handleCustomRequest = async () => {
    try {
      await api.post('/custom-requests', {
        storeId: product.storeId,
        title: customForm.title || `Customization for ${product.title}`,
        description: customForm.description,
        personalizationText: customForm.personalizationText,
        budget: Number(customForm.budget) || product.price,
        expectedDate: customForm.expectedDate || new Date().toISOString()
      });
      setMessage('Custom request sent to the creator!');
      setCustomOpen(false);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to send custom request');
    }
  };

  if (!product) return <Container sx={{ mt: 10, textAlign: 'center' }}><Typography>Loading product details...</Typography></Container>;

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 10 }}>
      <Card elevation={0} sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, border: '1px solid #eaeaea', borderRadius: 4, p: 2 }}>
        <Box sx={{ width: { xs: '100%', md: '50%' } }}>
          <CardMedia
            component="img"
            src={product.images?.[0] || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=400&auto=format&fit=crop'}
            sx={{ borderRadius: 4, objectFit: 'cover', height: '100%', minHeight: 400 }}
          />
        </Box>
        <Box sx={{ width: { xs: '100%', md: '50%' }, py: 2 }}>
          <Typography variant="overline" color="primary.main" fontWeight="bold">
            {product.category || 'Product'}
          </Typography>
          <Typography variant="h3" fontWeight={800} gutterBottom>
            {product.title}
          </Typography>
          <Typography variant="h4" color="text.primary" fontWeight="bold" sx={{ mb: 3 }}>
            ₹{product.price}
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            {product.description}
          </Typography>
          
          <Divider sx={{ my: 3 }} />

          <Stack spacing={2}>
            <Button variant="contained" size="large" onClick={addToCart} startIcon={<ShoppingCartIcon />} fullWidth sx={{ py: 1.5, fontSize: '1.1rem' }}>
              Add to Cart
            </Button>
            
            {product.customizationEnabled && (
              <Button variant="outlined" size="large" onClick={() => setCustomOpen(true)} startIcon={<AutoAwesomeIcon />} fullWidth sx={{ py: 1.5 }}>
                Request Customization
              </Button>
            )}
          </Stack>
        </Box>
      </Card>

      {/* Custom Request Dialog */}
      <Dialog open={customOpen} onClose={() => setCustomOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle fontWeight="bold">Request Customization</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Describe exactly what you want the creator to modify or personalize on this item.
            </Typography>
            <TextField label="Personalization Text" fullWidth value={customForm.personalizationText} onChange={e => setCustomForm({...customForm, personalizationText: e.target.value})} placeholder="e.g. Engrave 'John & Jane'" />
            <TextField label="Detailed Instructions" multiline minRows={3} fullWidth value={customForm.description} onChange={e => setCustomForm({...customForm, description: e.target.value})} />
            <Box display="flex" gap={2}>
              <TextField label="Proposed Budget (₹)" type="number" fullWidth value={customForm.budget} onChange={e => setCustomForm({...customForm, budget: e.target.value})} />
              <TextField label="Needed By" type="date" InputLabelProps={{ shrink: true }} fullWidth value={customForm.expectedDate} onChange={e => setCustomForm({...customForm, expectedDate: e.target.value})} />
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setCustomOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCustomRequest}>Send Request</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={!!message} autoHideDuration={4000} onClose={() => setMessage('')}>
        <Alert severity="success" sx={{ width: '100%' }}>{message}</Alert>
      </Snackbar>
      <Snackbar open={!!error} autoHideDuration={4000} onClose={() => setError('')}>
        <Alert severity="error" sx={{ width: '100%' }}>{error}</Alert>
      </Snackbar>
    </Container>
  );
}
