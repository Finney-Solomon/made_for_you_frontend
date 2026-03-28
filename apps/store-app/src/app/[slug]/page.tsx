import { Card, CardContent, Typography, Button, Container, Box, CardMedia, Chip, Divider, Grid } from '@mui/material';
import Link from 'next/link';
import StoreIcon from '@mui/icons-material/Storefront';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';

async function getStore(slug: string) {
  try {
    const storeRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/stores/${slug}`, { cache: 'no-store' });
    const productRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, { cache: 'no-store' });
    const storeData = await storeRes.json();
    const productData = await productRes.json();
    const all = productData?.data?.items || [];
    const store = storeData?.data?.store;
    if (!store) return { store: null, products: [] };
    return { store, products: all.filter((p: any) => p.storeId === store._id) };
  } catch (err) {
    return { store: null, products: [] };
  }
}

export default async function StorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let { store, products } = await getStore(slug);

  let isDummy = false;
  
  if (!store) {
    isDummy = true;
    store = {
      _id: 'dummy_store_1',
      ownerId: 'dummy_u1',
      name: slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') || 'Demo Store',
      slug: slug,
      description: 'This is a beautifully crafted demo store populated with dummy data since the live API connection could not find a matching store.',
      category: 'crafts',
      status: 'active'
    };
    
    products = [
      {
        _id: 'dummy_p1',
        title: 'Handcrafted Minimalist Desk Lamp',
        price: 4999,
        description: 'A beautiful blend of polished oak and matte black metal. Perfect for late-night work sessions.',
        images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=400&auto=format&fit=crop'],
        category: 'home_decor',
        storeId: store._id,
        creatorId: store.ownerId,
        customizationEnabled: true,
        status: 'active'
      },
      {
        _id: 'dummy_p2',
        title: 'Custom Laser-Engraved Notebook',
        price: 1200,
        description: 'Premium faux-leather notebook with your name or favorite quote laser engraved on the cover.',
        images: ['https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop'],
        category: 'stationery',
        storeId: store._id,
        creatorId: store.ownerId,
        customizationEnabled: true,
        status: 'active'
      }
    ];
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 10 }}>
      {isDummy && (
        <Box mb={4} p={3} bgcolor="info.light" borderRadius={2} color="info.contrastText">
          <Typography variant="body1" fontWeight="bold">
            Demo Mode: You are viewing an auto-generated dummy store because the store "{slug}" was not found in the database.
          </Typography>
        </Box>
      )}

      {/* Store Header Info */}
      <Box sx={{ p: 4, mb: 6, bgcolor: 'background.paper', borderRadius: 4, boxShadow: 2, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 3 }}>
        <Box>
          <Box display="flex" alignItems="center" gap={2} mb={1}>
            <Typography variant="h3" fontWeight={800}>{store.name}</Typography>
            <Chip label={store.category} color="primary" variant="outlined" size="small" />
          </Box>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600 }}>
            {store.description}
          </Typography>
        </Box>
        <Button variant="contained" component={Link} href="/cart" size="large" startIcon={<ShoppingBagIcon />}>
          View Cart
        </Button>
      </Box>

      <Divider sx={{ mb: 6 }} />

      <Typography variant="h4" fontWeight="bold" gutterBottom>Products</Typography>
      
      {products.length === 0 ? (
        <Typography color="text.secondary" sx={{ mt: 2 }}>This store hasn't listed any products yet.</Typography>
      ) : (
        <Grid container spacing={3}>
          {products.map((product: any) => (
            <Grid key={product._id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card elevation={1} sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.2s', '&:hover': { boxShadow: 4, transform: 'translateY(-4px)' } }}>
                <CardMedia
                  component="img"
                  height="220"
                  image={product.images?.[0] || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=400&auto=format&fit=crop'}
                  alt={product.title}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>{product.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flexGrow: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {product.description}
                  </Typography>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" color="primary.main" fontWeight="bold">₹{product.price}</Typography>
                    <Button variant="outlined" component={Link} href={`/${slug}/products/${product._id}`}>
                      Details
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
