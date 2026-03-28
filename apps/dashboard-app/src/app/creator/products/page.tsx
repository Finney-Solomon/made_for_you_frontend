'use client';
import { useEffect, useState } from 'react';
import { 
  Card, CardContent, Typography, Button, Box, Table, TableBody, 
  TableCell, TableContainer, TableHead, TableRow, Paper, Chip, 
  IconButton, Stack, CircularProgress, Divider, Container
} from '@mui/material';
import { api } from '../../../lib/api';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import InventoryIcon from '@mui/icons-material/Inventory';
import Link from 'next/link';
import CreatorOnboarding from '../../../components/CreatorOnboarding';

export default function CreatorProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const { data } = await api.get('/products');
        setProducts(data.data.items || []);
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter(p => p._id !== id));
    } catch (err) {
      alert('Failed to delete product');
    }
  };

  if (loading) return <Box p={6} display="flex" justifyContent="center"><CircularProgress /></Box>;

  return (
    <CreatorOnboarding>
      <Container maxWidth="lg" sx={{ mt: 6, mb: 10 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
          <Box>
            <Typography variant="h4" fontWeight={800} gutterBottom>
              Product Inventory
            </Typography>
            <Typography color="text.secondary">
              Manage your store's listings and stock levels.
            </Typography>
          </Box>
          <Button 
            variant="contained" 
            startIcon={<AddIcon />} 
            component={Link} 
            href="/creator/products/new"
            sx={{ borderRadius: 2, px: 3 }}
          >
            Add Product
          </Button>
        </Stack>

        {products.length === 0 ? (
          <Card elevation={0} sx={{ border: '1px dashed #e0e0e0', textAlign: 'center', py: 10 }}>
            <InventoryIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h5" color="text.secondary" gutterBottom>No products found</Typography>
            <Button variant="outlined" component={Link} href="/creator/products/new" sx={{ mt: 2 }}>Create your first product</Button>
          </Card>
        ) : (
          <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #eaeaea', borderRadius: 3 }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f9fafb' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Product</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Price</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Stock</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product._id} hover>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={2}>
                        <Box 
                          component="img" 
                          src={product.images?.[0] || 'https://via.placeholder.com/40'} 
                          sx={{ width: 48, height: 48, borderRadius: 2, objectFit: 'cover', bgcolor: '#f0f0f0' }} 
                        />
                        <Typography fontWeight={600}>{product.title}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip label={product.category} size="small" sx={{ textTransform: 'capitalize' }} />
                    </TableCell>
                    <TableCell>
                      <Typography fontWeight={600}>₹{product.price.toLocaleString()}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography color={product.stock < 5 ? 'error.main' : 'text.primary'} fontWeight={product.stock < 5 ? 700 : 400}>
                        {product.stock} units
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={product.stock > 0 ? 'In Stock' : 'Out of Stock'} 
                        color={product.stock > 0 ? 'success' : 'error'} 
                        size="small"
                        variant="outlined"
                        sx={{ fontWeight: 700 }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <IconButton size="small"><EditIcon fontSize="small" /></IconButton>
                        <IconButton size="small" color="error" onClick={() => handleDelete(product._id)}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>
    </CreatorOnboarding>
  );
}


