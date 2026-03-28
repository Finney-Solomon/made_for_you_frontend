import { Card, CardContent, Typography, Box, Button, Container, CardMedia, Grid, TextField, InputAdornment, MenuItem, Select, ToggleButton, ToggleButtonGroup } from '@mui/material';
import Link from 'next/link';
import { api } from '../../lib/api';
import SearchIcon from '@mui/icons-material/Search';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import StorefrontIcon from '@mui/icons-material/Storefront';
import CategoryIcon from '@mui/icons-material/Category';

async function getFeatured() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/marketplace/featured`, { cache: 'no-store' });
    const data = await res.json();
    return data?.data || { stores: [], products: [] };
  } catch (err) {
    return { stores: [], products: [] };
  }
}

async function getCreators() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/marketplace/creators`, { cache: 'no-store' });
    const data = await res.json();
    return data?.data || [];
  } catch (err) {
    return [];
  }
}

async function getProducts() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/marketplace/products`, { cache: 'no-store' });
    const data = await res.json();
    return data?.data || [];
  } catch (err) {
    return [];
  }
}

export default async function MarketplacePage() {
  const [featured, creators, products] = await Promise.all([
    getFeatured(),
    getCreators(),
    getProducts()
  ]);

  const DUMMY_STORES = [
    {
      _id: 'dummy_s1',
      name: 'Artisan Crafts Co.',
      slug: 'artisan-crafts',
      description: 'Handmade wooden crafts and gifts specifically tailored for special occasions.',
      category: 'gifts',
      status: 'active',
      ownerId: 'dummy_u1'
    }
  ];

  const DUMMY_PRODUCTS = [
    {
      _id: 'dummy_p1',
      title: 'Personalized Wooden Keepsake Box',
      price: 2500,
      description: 'A beautifully engraved wooden box, perfect for storing precious memories. Custom text available.',
      images: ['https://images.unsplash.com/photo-1544413660-299165566b1d?q=80&w=400&auto=format&fit=crop'],
      category: 'gifts',
      storeId: DUMMY_STORES[0],
      creatorId: 'dummy_u1',
      customizationEnabled: true,
      status: 'active'
    }
  ];

  let displayProducts = (products && products.length > 0) ? products : (featured.products && featured.products.length > 0 ? featured.products : []);
  // Toggle this to test empty state:
  if (displayProducts.length === 0) displayProducts = DUMMY_PRODUCTS; 

  return (
    <Container maxWidth="lg" sx={{ mt: 6, mb: 12 }}>
      
      {/* Page Header */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h3" fontWeight={800} gutterBottom>
          Marketplace
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
          Discover unique handcrafted products from our community of creators
        </Typography>
      </Box>

      {/* Filters Row */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', mb: 8, py: 3, borderTop: '1px solid #eaeaea', borderBottom: '1px solid #eaeaea' }}>
        <Box sx={{ display: 'flex', bgcolor: 'white', borderRadius: 2, border: '1px solid #eaeaea', overflow: 'hidden' }}>
          <Button variant="contained" startIcon={<CategoryIcon />} disableElevation sx={{ borderRadius: 0, px: 3, py: 1 }}>
            Products
          </Button>
          <Button variant="text" color="inherit" startIcon={<StorefrontIcon />} sx={{ borderRadius: 0, px: 3, py: 1, color: 'text.secondary', fontWeight: 600 }}>
            Creators
          </Button>
        </Box>

        <TextField
          placeholder="Search..."
          size="small"
          InputProps={{
            startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment>,
            sx: { bgcolor: 'white', borderRadius: 2, minWidth: 300, '& fieldset': { borderColor: '#eaeaea' } }
          }}
        />

        <Box sx={{ display: 'flex', gap: 2, ml: 'auto' }}>
          <Select size="small" defaultValue="all" sx={{ bgcolor: 'white', borderRadius: 2, minWidth: 160, '& fieldset': { borderColor: '#eaeaea' } }}>
            <MenuItem value="all">All Categories</MenuItem>
            <MenuItem value="gifts">Gifts</MenuItem>
            <MenuItem value="art">Art & Prints</MenuItem>
          </Select>
          <Select size="small" defaultValue="newest" sx={{ bgcolor: 'white', borderRadius: 2, minWidth: 140, '& fieldset': { borderColor: '#eaeaea' } }}>
            <MenuItem value="newest">Newest</MenuItem>
            <MenuItem value="price_asc">Price: Low to High</MenuItem>
          </Select>
        </Box>
      </Box>

      {/* Content Area */}
      {displayProducts.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 12, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Inventory2OutlinedIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 3 }} />
          <Typography variant="h5" fontWeight={700} gutterBottom>
            No products found
          </Typography>
          <Typography color="text.secondary">
            Try adjusting your search or filters
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={4}>
          {displayProducts.map((product: any) => (
            <Grid key={product._id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <Card elevation={0} sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.2s', border: '1px solid #eaeaea', borderRadius: 4, overflow: 'hidden', '&:hover': { borderColor: 'primary.main', transform: 'translateY(-4px)' } }}>
                <CardMedia
                  component="img"
                  height="240"
                  image={product.images?.[0] || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=400&auto=format&fit=crop'}
                  alt={product.title}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography variant="h6" fontWeight={700} sx={{ mb: 1, fontSize: '1.1rem', lineHeight: 1.3 }}>{product.title}</Typography>
                  <Typography variant="h6" color="primary.main" fontWeight={800} sx={{ mb: 2 }}>₹{product.price}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {product.description}
                  </Typography>
                </CardContent>
                <Box sx={{ p: 3, pt: 0 }}>
                   {product.storeId && product.storeId.slug ? (
                    <Button fullWidth variant="outlined" component="a" href={`http://store.madeforyou.local:3002/${product.storeId.slug}`} sx={{ borderRadius: 2, fontWeight: 700 }}>
                      View in Store
                    </Button>
                   ) : (
                    <Button fullWidth variant="outlined" disabled sx={{ borderRadius: 2 }}>
                      Available Soon
                    </Button>
                   )}
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
