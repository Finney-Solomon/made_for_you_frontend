import { Card, CardContent, Typography, Stack, Button } from '@mui/material';
import Link from 'next/link';

export default function DashboardHomePage() {
  return (
    <Card><CardContent>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      <Stack direction="row" spacing={2}>
        <Button component={Link} href="/creator/products" variant="contained">Creator Products</Button>
        <Button component={Link} href="/creator/orders" variant="outlined">Creator Orders</Button>
        <Button component={Link} href="/admin" variant="outlined">Admin Overview</Button>
      </Stack>
    </CardContent></Card>
  );
}
