'use client';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Tooltip, Container } from '@mui/material';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, clearAuth } from '../redux/store';
import { api } from '../lib/api';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

export default function Topnav() {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
      if (typeof document !== 'undefined') {
        document.cookie = 'm4u_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
      }
      dispatch(clearAuth());
    } catch (err) {
      console.error('Failed to logout', err);
    }
  };

  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'white', color: 'text.primary', borderBottom: '1px solid #eaeaea', py: 0.5 }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          
          {/* Logo and Main Links */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Box component={Link} href="/" sx={{ display: 'flex', gap: 1.5, alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
              <Box sx={{ bgcolor: 'primary.main', color: 'white', p: 0.8, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AutoAwesomeIcon fontSize="small" />
              </Box>
              <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: '-0.5px' }}>
                MadeForYou
              </Typography>
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, alignItems: 'center', ml: 2 }}>
              <Typography component={Link} href="/marketplace" variant="body2" fontWeight={600} color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'text.primary' } }}>
                Marketplace
              </Typography>
              <Typography component={Link} href="/marketplace" variant="body2" fontWeight={600} color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'text.primary' } }}>
                Creators
              </Typography>
              <Typography component={Link} href="/marketplace" variant="body2" fontWeight={600} color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'text.primary' } }}>
                Custom Orders
              </Typography>
            </Box>
          </Box>

            {/* Right Sidebar */}
          <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            <IconButton size="small" sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}>
              <SearchIcon />
            </IconButton>
            <IconButton size="small" component={Link} href="/cart" sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}>
              <ShoppingCartOutlinedIcon />
            </IconButton>

            {!user ? (
              <>
                <Typography component={Link} href="/login" variant="body2" fontWeight={600} color="text.primary" sx={{ textDecoration: 'none', display: { xs: 'none', sm: 'block' } }}>
                  Sign In
                </Typography>
                <Button variant="contained" color="primary" component={Link} href="/signup" disableElevation sx={{ borderRadius: 2, px: 3 }}>
                  Get Started
                </Button>
              </>
            ) : (
              <>
                <Typography component={Link} href="/orders" variant="body2" fontWeight={600} color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'text.primary' } }}>
                  My Orders
                </Typography>
                <Typography component={Link} href="/custom-requests" variant="body2" fontWeight={600} color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'text.primary' } }}>
                  My Requests
                </Typography>

                {user.roles && user.roles.includes('creator') && (
                  <Typography component="a" href="http://dashboard.madeforyou.local" target="_blank" variant="body2" fontWeight={800} color="primary.main" sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Dashboard
                  </Typography>
                )}
                {user.roles && user.roles.includes('super_admin') && (
                  <Typography component="a" href="http://localhost:3003/" target="_blank" variant="body2" fontWeight={800} color="primary.main" sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Admin
                  </Typography>
                )}
                <Tooltip title={user.email || ''}>
                  <Box sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: 'primary.light', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography variant="body2" fontWeight="bold" color="primary.main">
                      {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </Typography>
                  </Box>
                </Tooltip>
                <Button variant="text" color="inherit" onClick={handleLogout} sx={{ color: 'text.secondary', fontWeight: 600, '&:hover': { color: 'error.main', bgcolor: 'transparent' } }}>
                  Logout
                </Button>
              </>
            )}
          </Box>
          
        </Toolbar>
      </Container>
    </AppBar>
  );
}
