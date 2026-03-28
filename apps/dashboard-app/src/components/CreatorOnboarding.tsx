'use client';
import { useEffect, useState, ReactNode } from 'react';
import { 
  Box, Typography, Card, CardContent, TextField, 
  Button, Stack, Container, CircularProgress, Chip, 
  Select, MenuItem, InputLabel, FormControl, Alert, Grid
} from '@mui/material';
import { api } from '../lib/api';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import TimerIcon from '@mui/icons-material/Timer';

interface CreatorOnboardingProps {
  children: ReactNode;
}

export default function CreatorOnboarding({ children }: CreatorOnboardingProps) {
  const [store, setStore] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    storeName: '',
    slug: '',
    category: '',
    description: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    loadStore();
  }, []);

  const loadStore = async () => {
    try {
      const { data } = await api.get('/stores/me/current');
      setStore(data.data);
    } catch (err: any) {
      if (err.response?.status === 404 || err.response?.status === 403) {
        setStore(null);
      } else {
        console.error('Failed to load store', err);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await api.post('/creator/apply', formData);
      loadStore();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Box p={6} display="flex" justifyContent="center"><CircularProgress /></Box>;

  // CASE 1: Store is active - show the dashboard
  if (store && store.status === 'active') {
    return <>{children}</>;
  }

  // CASE 2: Store is pending approval
  if (store && store.status === 'pending') {
    return (
      <Container maxWidth="sm" sx={{ mt: 10, textAlign: 'center' }}>
        <TimerIcon sx={{ fontSize: 80, color: 'warning.main', mb: 3 }} />
        <Typography variant="h3" fontWeight={800} gutterBottom>Application Pending</Typography>
        <Typography variant="h6" color="text.secondary" mb={4}>
          Your store "<strong>{store.name}</strong>" is currently being reviewed by our team.
        </Typography>
        <Card sx={{ p: 4, bgcolor: '#fdfdfd', borderRadius: 4, border: '1px solid #eaeaea' }}>
          <Typography variant="body1" color="text.secondary" mb={3}>
            We'll notify you via email once your account is activated. Usually, this takes 24-48 hours.
          </Typography>
          <Button variant="outlined" onClick={loadStore} disabled={loading}>Refresh Status</Button>
        </Card>
      </Container>
    );
  }

  // CASE 3: No store - show onboarding form
  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 10 }}>
      <Box textAlign="center" mb={6}>
        <Box sx={{ bgcolor: 'primary.main', color: 'white', display: 'inline-flex', p: 1.5, borderRadius: 3, mb: 3 }}>
          <AutoAwesomeIcon fontSize="large" />
        </Box>
        <Typography variant="h3" fontWeight={800} gutterBottom>Welcome to MadeForYou</Typography>
        <Typography variant="h6" color="text.secondary">
          Ready to share your creations with the world? Start your creator journey here.
        </Typography>
      </Box>

      <Card elevation={0} sx={{ borderRadius: 6, border: '1px solid #eaeaea', overflow: 'hidden' }}>
        <Grid container>
          <Grid size={{ xs: 12, md: 5 }} sx={{ bgcolor: '#f0f9f8', p: 5 }}>
            <Typography variant="h5" fontWeight={800} gutterBottom>Store Setup</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
              Fill in your basic store details. You can always change your description later.
            </Typography>
            
            <Stack spacing={3}>
               <Box>
                 <Typography variant="subtitle2" fontWeight={700}>1. Name your shop</Typography>
                 <Typography variant="caption" color="text.secondary">Pick a unique and catchy name.</Typography>
               </Box>
               <Box>
                 <Typography variant="subtitle2" fontWeight={700}>2. Create a URL</Typography>
                 <Typography variant="caption" color="text.secondary">This is how customers find you.</Typography>
               </Box>
               <Box>
                 <Typography variant="subtitle2" fontWeight={700}>3. Describe your work</Typography>
                 <Typography variant="caption" color="text.secondary">Tell everyone what makes you special.</Typography>
               </Box>
            </Stack>
          </Grid>
          
          <Grid size={{ xs: 12, md: 7 }} sx={{ p: 5 }}>
            <form onSubmit={handleApply}>
              <Stack spacing={4}>
                <TextField 
                  label="Store Name" 
                  fullWidth 
                  required 
                  value={formData.storeName}
                  onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                  placeholder="e.g. Handmade Heaven"
                />
                
                <TextField 
                  label="Store Slug (URL)" 
                  fullWidth 
                  required 
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                  placeholder="e.g. handmade-heaven"
                  helperText={`Your store URL will be: madeforyou.com/store/${formData.slug || '...'}`}
                />

                <FormControl fullWidth required>
                  <InputLabel>Primary Category</InputLabel>
                  <Select
                    value={formData.category}
                    label="Primary Category"
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <MenuItem value="clothing">Clothing</MenuItem>
                    <MenuItem value="home_decor">Home Decor</MenuItem>
                    <MenuItem value="jewelry">Jewelry</MenuItem>
                    <MenuItem value="art">Art & Collectibles</MenuItem>
                    <MenuItem value="gifts">Gifts</MenuItem>
                  </Select>
                </FormControl>

                <TextField 
                  label="About Your Store" 
                  fullWidth 
                  required 
                  multiline 
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Tell customers about your craftsmanship and customization options..."
                />

                {error && <Alert severity="error">{error}</Alert>}

                <Button 
                  type="submit" 
                  variant="contained" 
                  size="large" 
                  fullWidth 
                  disabled={submitting}
                  sx={{ py: 1.5, borderRadius: 3, fontWeight: 700 }}
                >
                  {submitting ? 'Submitting...' : 'Apply as Creator'}
                </Button>
              </Stack>
            </form>
          </Grid>
        </Grid>
      </Card>
      
      <Box mt={6} textAlign="center" color="text.disabled">
        <Typography variant="body2">By applying, you agree to MadeForYou Creator Terms of Service.</Typography>
      </Box>
    </Container>
  );
}
