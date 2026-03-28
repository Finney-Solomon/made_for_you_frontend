import { Card, CardContent, Typography, Box, Container, Grid } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import StorefrontIcon from '@mui/icons-material/Storefront';
import InventoryIcon from '@mui/icons-material/Inventory';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import RequireAuth from '../components/RequireAuth';

import { cookies } from 'next/headers';

async function getOverview() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('mfy_access')?.value || cookieStore.get('m4u_token')?.value;

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/overview`, {
      cache: 'no-store',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` })
      }
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.data;
  } catch (err) {
    return null;
  }
}

export default async function AdminHome() {
  const overview = await getOverview() || {
    totalUsers: 1240,
    totalStores: 84,
    totalProducts: 10450,
    totalOrders: 3200,
    totalRevenue: '1,450,000'
  };

  const statCards = [
    { title: 'Total Users', value: overview.totalUsers, icon: <PeopleIcon fontSize="large" sx={{ color: '#1c7b6d' }} />, color: '#f0f9f8' },
    { title: 'Total Stores', value: overview.totalStores, icon: <StorefrontIcon fontSize="large" sx={{ color: '#1c7b6d' }} />, color: '#f0f9f8' },
    { title: 'Total Products', value: overview.totalProducts, icon: <InventoryIcon fontSize="large" sx={{ color: '#1c7b6d' }} />, color: '#f0f9f8' },
    { title: 'Total Orders', value: overview.totalOrders, icon: <ShoppingCartIcon fontSize="large" sx={{ color: '#1c7b6d' }} />, color: '#f0f9f8' },
    { title: 'Total Revenue', value: `₹${overview.totalRevenue}`, icon: <AccountBalanceWalletIcon fontSize="large" sx={{ color: '#1c7b6d' }} />, color: '#f0f9f8' }
  ];

  return (
    <RequireAuth allowedRoles={['super_admin']} fallbackUrl="http://localhost:3000/login">
      <Container maxWidth="xl" sx={{ mt: 6, mb: 12 }}>
        <Typography variant="h3" fontWeight={800} gutterBottom mb={6}>
          Platform Overview
        </Typography>

        <Grid container spacing={4}>
          {statCards.map((stat, idx) => (
            <Grid key={idx} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card elevation={0} sx={{ display: 'flex', alignItems: 'center', p: 3, borderRadius: 4, transition: '0.3s', border: '1px solid #eaeaea', '&:hover': { borderColor: 'primary.main', transform: 'translateY(-4px)' } }}>
                <Box sx={{ p: 2, borderRadius: 3, bgcolor: stat.color, mr: 3, display: 'flex' }}>
                  {stat.icon}
                </Box>
                <Box>
                  <Typography color="text.secondary" fontWeight={600} variant="body2">{stat.title}</Typography>
                  <Typography variant="h4" fontWeight={800}>{stat.value}</Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </RequireAuth>
  );
}
