'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, TextField, Button, Typography, Stack, Container, Box, Checkbox, FormControlLabel, Select, MenuItem, InputLabel, FormControl, CircularProgress, Alert } from '@mui/material';
import { api } from '../../../../lib/api';
import { useRouter } from 'next/navigation';
import CreatorOnboarding from '../../../../components/CreatorOnboarding';

export default function NewProductPage() {
  const router = useRouter();
  const [loadingStore, setLoadingStore] = useState(true);
  const [storeId, setStoreId] = useState('');
  
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    images: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=400&auto=format&fit=crop',
    customizationEnabled: false
  });
  
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadStore() {
      try {
        const { data } = await api.get('/stores/me/current');
        setStoreId(data.data._id);
      } catch (err) {
        console.error('Could not load store for product creation');
      } finally {
        setLoadingStore(false);
      }
    }
    loadStore();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeId) {
      setError('No store found. You must have a store to create products.');
      return;
    }
    
    setMessage('');
    setError('');
    
    try {
      const payload = {
        storeId,
        title: form.title,
        description: form.description,
        price: Number(form.price),
        stock: Number(form.stock),
        category: form.category,
        images: [form.images],
        customizationEnabled: form.customizationEnabled
      };
      
      const { data } = await api.post('/products', payload);
      setMessage(data.message || 'Product created successfully!');
      setTimeout(() => router.push('/creator'), 1500);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create product.');
    }
  };

  if (loadingStore) return <Box p={4} display="flex" justifyContent="center"><CircularProgress /></Box>;

  return (
    <CreatorOnboarding>
      <Container maxWidth="md">
        <Box sx={{ mt: 4, mb: 10 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Add New Product
          </Typography>
          <Typography variant="body1" color="text.secondary" mb={4}>
            List a new item on your store
          </Typography>

          <Card elevation={2}>
            <CardContent sx={{ p: { xs: 3, md: 5 } }}>
              <form onSubmit={submit}>
                <Stack spacing={4}>
                  <TextField 
                    label="Product Title" 
                    value={form.title} 
                    onChange={(e) => setForm({ ...form, title: e.target.value })} 
                    fullWidth 
                    required 
                  />
                  
                  <TextField 
                    label="Description" 
                    multiline 
                    minRows={4} 
                    value={form.description} 
                    onChange={(e) => setForm({ ...form, description: e.target.value })} 
                    fullWidth 
                    required 
                  />

                  <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
                    <TextField 
                      label="Price (₹)" 
                      type="number" 
                      value={form.price} 
                      onChange={(e) => setForm({ ...form, price: e.target.value })} 
                      fullWidth 
                      required 
                      InputProps={{ inputProps: { min: 0 } }}
                    />
                    <TextField 
                      label="Stock Quantity" 
                      type="number" 
                      value={form.stock} 
                      onChange={(e) => setForm({ ...form, stock: e.target.value })} 
                      fullWidth 
                      required 
                      InputProps={{ inputProps: { min: 0 } }}
                    />
                    <FormControl fullWidth required>
                      <InputLabel>Category</InputLabel>
                      <Select
                        value={form.category}
                        label="Category"
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                      >
                        <MenuItem value="clothing">Clothing</MenuItem>
                        <MenuItem value="home_decor">Home Decor</MenuItem>
                        <MenuItem value="jewelry">Jewelry</MenuItem>
                        <MenuItem value="art">Art & Collectibles</MenuItem>
                        <MenuItem value="gifts">Gifts</MenuItem>
                        <MenuItem value="other">Other</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                  
                  <TextField 
                    label="Image URL" 
                    value={form.images} 
                    onChange={(e) => setForm({ ...form, images: e.target.value })} 
                    fullWidth 
                    helperText="Provide a direct URL to an image. (Using a placeholder for now)"
                  />

                  <FormControlLabel
                    control={<Checkbox checked={form.customizationEnabled} onChange={(e) => setForm({ ...form, customizationEnabled: e.target.checked })} />}
                    label="Allow customers to add custom personalization text to this item"
                  />

                  <Button variant="contained" type="submit" size="large">
                    Create Product
                  </Button>
                  
                  {message && <Alert severity="success">{message}</Alert>}
                  {error && <Alert severity="error">{error}</Alert>}
                </Stack>
              </form>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </CreatorOnboarding>
  );
}

