import { Container, Box, Typography, Stack, Grid, Avatar, Divider } from '@mui/material';
import Link from 'next/link';
import SessionBoot from '../components/SessionBoot';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import PublicIcon from '@mui/icons-material/Public';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ShieldIcon from '@mui/icons-material/Shield';
import VerifiedIcon from '@mui/icons-material/Verified';
import ThumbUpAltIcon from '@mui/icons-material/ThumbUpAlt';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { MfyButton, MfyCard } from '@mfy/shared-ui';

export default function HomePage() {
  const categories = [
    { title: 'Art & Prints', bg: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=400&h=300&fit=crop' },
    { title: 'Clothing & Fashion', bg: 'https://images.unsplash.com/photo-1550614000-4b95d4ebf08f?q=80&w=400&h=300&fit=crop' },
    { title: 'Handmade Crafts', bg: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=400&h=300&fit=crop' },
    { title: 'Home Decor', bg: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400&h=300&fit=crop' },
    { title: 'Jewelry & Accessories', bg: 'https://images.unsplash.com/photo-1599643478524-fb66f70fa21e?q=80&w=400&h=300&fit=crop' },
    { title: 'Personalized Gifts', bg: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=400&h=300&fit=crop' }
  ];

  return (
    <Box sx={{ bgcolor: 'white' }}>
      <SessionBoot />

      {/* Hero Section */}
      <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 16 }, pb: { xs: 8, md: 12 } }}>
        <Box sx={{ maxWidth: 700 }}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, bgcolor: '#f0f9f8', color: 'primary.dark', px: 2, py: 0.8, borderRadius: 8, mb: 4 }}>
            <AutoAwesomeIcon fontSize="small" />
            <Typography variant="body2" fontWeight={600}>The marketplace for handcrafted goods</Typography>
          </Box>
          <Typography variant="h2" sx={{ fontSize: { xs: '3rem', md: '4.5rem' }, fontWeight: 800, lineHeight: 1.1, mb: 3 }}>
            Unique Creations, <Box component="span" sx={{ color: 'primary.main' }}>Made For You</Box>
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, mb: 5, maxWidth: 500, lineHeight: 1.6 }}>
            Discover one-of-a-kind products from independent artisans and creators. Request custom designs tailored to your vision.
          </Typography>
          
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 6 }}>
            <MfyButton color="primary" component={Link} href="/marketplace" endIcon={<ArrowForwardIcon />}>
              Explore Marketplace
            </MfyButton>
            <MfyButton variant="outlined" component={Link} href="/become-creator" sx={{ borderColor: '#e0e0e0', color: 'text.primary', '&:hover': { borderColor: '#ccc', bgcolor: 'transparent' } }}>
              Start Selling
            </MfyButton>
          </Stack>

          <Stack direction="row" spacing={4} alignItems="center">
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="body2" color="primary.main" fontSize="1.2rem">👥</Typography>
              <Typography variant="body2" fontWeight={600} color="text.primary">500+ Creators</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="body2" color="primary.main" fontSize="1.2rem">📦</Typography>
              <Typography variant="body2" fontWeight={600} color="text.primary">10K+ Products</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="body2" sx={{ color: '#fbbf24' }} fontSize="1.2rem">⭐</Typography>
              <Typography variant="body2" fontWeight={600} color="text.primary">4.9 Rating</Typography>
            </Box>
          </Stack>
        </Box>
      </Container>


      {/* Shop by Category */}
      <Box sx={{ bgcolor: 'white', py: 8, borderTop: '1px solid #f0f0f0' }}>
        <Container maxWidth="lg">
          <Box display="flex" justifyContent="space-between" alignItems="flex-end" mb={4}>
            <Box>
              <Typography variant="h4" fontWeight={800} gutterBottom>Shop by Category</Typography>
              <Typography color="text.secondary">Find exactly what you're looking for</Typography>
            </Box>
            <MfyButton variant="text" endIcon={<ArrowForwardIcon />} component={Link} href="/marketplace" sx={{ color: 'text.primary', '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' } }}>
              View all
            </MfyButton>
          </Box>

          <Box sx={{ display: 'flex', gap: 3, overflowX: 'auto', pb: 2, '&::-webkit-scrollbar': { display: 'none' }, msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
            {categories.map((cat, i) => (
              <Box key={i} sx={{ position: 'relative', minWidth: 260, height: 160, borderRadius: 4, overflow: 'hidden', flexShrink: 0, cursor: 'pointer', '&:hover img': { transform: 'scale(1.05)' } }}>
                <Box component="img" src={cat.bg} alt={cat.title} sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
                <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 60%)' }} />
                <Typography variant="body1" fontWeight={700} sx={{ position: 'absolute', bottom: 16, left: 16, color: 'white' }}>
                  {cat.title}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* How it Works & Features */}
      <Box sx={{ bgcolor: 'white', py: { xs: 10, md: 16 } }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={10}>
            <Typography variant="h3" fontWeight={800} gutterBottom>How It Works</Typography>
            <Typography color="text.secondary">Three simple steps to find your perfect handcrafted piece</Typography>
          </Box>

          <Grid container spacing={8} sx={{ mb: 16 }}>
            {[
              { icon: <PublicIcon />, title: 'Discover Creators', desc: 'Browse our curated marketplace of talented independent artisans and creators.' },
              { icon: <DesignServicesIcon />, title: 'Request Custom Work', desc: 'Found a creator you love? Submit a custom design request with your vision.' },
              { icon: <LocalShippingIcon />, title: 'Receive Your Piece', desc: 'Get your unique, handcrafted item delivered right to your doorstep.' }
            ].map((step, i) => (
              <Grid key={i} size={{ xs: 12, md: 4 }}>
                <Box textAlign="center">
                  <Avatar sx={{ width: 80, height: 80, bgcolor: '#f0f9f8', color: 'primary.main', mx: 'auto', mb: 3 }}>
                    {step.icon}
                  </Avatar>
                  <Typography variant="h6" fontWeight={700} gutterBottom>{step.title}</Typography>
                  <Typography color="text.secondary" variant="body2" sx={{ lineHeight: 1.6 }}>{step.desc}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          <Divider sx={{ mb: 10, opacity: 0.5 }} />

          <Grid container spacing={6}>
            {[
              { icon: <ShieldIcon fontSize="small"/>, title: 'Secure Payments', desc: 'Your transactions are protected with industry-standard encryption' },
              { icon: <ThumbUpAltIcon fontSize="small"/>, title: 'Satisfaction Guaranteed', desc: 'Love your purchase or we will work with the creator to make it right' },
              { icon: <VerifiedIcon fontSize="small"/>, title: 'Verified Creators', desc: 'Every creator is vetted to ensure quality and reliability' }
            ].map((feat, i) => (
              <Grid key={i} size={{ xs: 12, md: 4 }}>
                <Box display="flex" gap={2} alignItems="flex-start">
                  <Avatar sx={{ width: 40, height: 40, bgcolor: '#f0f9f8', color: 'primary.main' }}>
                    {feat.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="body1" fontWeight={700} gutterBottom>{feat.title}</Typography>
                    <Typography color="text.secondary" variant="body2" sx={{ lineHeight: 1.5 }}>{feat.desc}</Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Final CTA */}
      <Box sx={{ pb: 12, px: 2 }}>
        <Container maxWidth="lg">
          <MfyCard sx={{ bgcolor: 'primary.main', borderRadius: 4, textAlign: 'center', py: { xs: 8, md: 10 }, px: 2 }}>
            <Typography variant="h3" color="white" fontWeight={800} gutterBottom>
              Ready to Share Your Craft with the World?
            </Typography>
            <Typography variant="h6" color="white" sx={{ opacity: 0.9, maxWidth: 600, mx: 'auto', mb: 5, fontWeight: 400 }}>
              Join our community of independent creators and start selling your unique handcrafted products today.
            </Typography>
            <MfyButton component={Link} href="/become-creator" endIcon={<ArrowForwardIcon />} sx={{ bgcolor: 'white', color: 'primary.dark', px: 4, py: 1.5, fontWeight: 700, '&:hover': { bgcolor: '#f5f5f5' } }}>
              Become a Creator
            </MfyButton>
          </MfyCard>
        </Container>
      </Box>

    </Box>
  );
}
