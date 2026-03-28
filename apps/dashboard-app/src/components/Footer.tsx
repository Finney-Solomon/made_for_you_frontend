import { Box, Container, Typography, Grid, Divider } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import Link from 'next/link';

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'white', pt: 10, pb: 6, borderTop: '1px solid #eaeaea' }}>
      <Container maxWidth="lg">
        <Grid container spacing={8}>
          
          {/* Brand Column */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', color: 'inherit', mb: 2 }}>
              <Box sx={{ bgcolor: 'primary.main', color: 'white', p: 0.8, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AutoAwesomeIcon fontSize="small" />
              </Box>
              <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: '-0.5px', color: 'text.primary' }}>
                MadeForYou
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 280, lineHeight: 1.6 }}>
              Discover unique handcrafted products from independent creators worldwide.
            </Typography>
          </Grid>

          {/* Links Columns */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Grid container spacing={4}>
              <Grid size={{ xs: 6, sm: 4 }}>
                <Typography variant="body1" fontWeight={800} color="text.primary" gutterBottom sx={{ mb: 2 }}>
                  Marketplace
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Typography component={Link} href="/marketplace" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>Browse All</Typography>
                  <Typography component={Link} href="/marketplace" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>Jewelry</Typography>
                  <Typography component={Link} href="/marketplace" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>Art & Prints</Typography>
                  <Typography component={Link} href="/marketplace" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>Home Decor</Typography>
                </Box>
              </Grid>

              <Grid size={{ xs: 6, sm: 4 }}>
                <Typography variant="body1" fontWeight={800} color="text.primary" gutterBottom sx={{ mb: 2 }}>
                  For Creators
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Typography component={Link} href="/become-creator" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>Start Selling</Typography>
                  <Typography component="a" href="http://dashboard.madeforyou.local:3001" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>Dashboard</Typography>
                  <Typography component="a" href="http://dashboard.madeforyou.local:3001" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>Manage Products</Typography>
                </Box>
              </Grid>

              <Grid size={{ xs: 6, sm: 4 }}>
                <Typography variant="body1" fontWeight={800} color="text.primary" gutterBottom sx={{ mb: 2 }}>
                  Support
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Typography component={Link} href="/" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>Help Center</Typography>
                  <Typography component={Link} href="/" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>Privacy Policy</Typography>
                  <Typography component={Link} href="/" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>Terms of Service</Typography>
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        
        <Divider sx={{ mt: 8, mb: 4 }} />
        
        <Typography variant="body2" color="text.secondary" align="center">
          © {new Date().getFullYear()} MadeForYou. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
