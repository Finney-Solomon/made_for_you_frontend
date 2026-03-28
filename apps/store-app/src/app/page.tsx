import Link from 'next/link';
import { Card, CardContent, Typography, Button } from '@mui/material';

export default function StoreHome() {
  return (
    <Card><CardContent>
      <Typography variant="h4">Storefront App</Typography>
      <Button component={Link} href="/handmade-by-creator" variant="contained">Open Demo Store</Button>
    </CardContent></Card>
  );
}
