'use client';
import { useEffect, useState } from 'react';
import { 
  Container, Typography, Box, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Chip, 
  CircularProgress, Avatar, Stack
} from '@mui/material';
import { api } from '../../lib/api';
import RequireAuth from '../../components/RequireAuth';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const { data } = await api.get('/admin/users');
      setUsers(data.data.items || []);
    } catch (err) {
      console.error('Failed to load users', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <RequireAuth allowedRoles={['super_admin']} fallbackUrl="http://localhost:3000/login">
      <Container maxWidth="xl" sx={{ mt: 6, mb: 12 }}>
        <Box mb={6}>
          <Typography variant="h3" fontWeight={800} gutterBottom>
            User Management
          </Typography>
          <Typography color="text.secondary">
            Oversee all registered users and their platform roles.
          </Typography>
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" p={8}><CircularProgress /></Box>
        ) : (
          <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 4, border: '1px solid #eaeaea', overflow: 'hidden' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f9fafb' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 800 }}>User</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Roles</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Joined Date</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 800 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user._id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar sx={{ bgcolor: 'primary.light', color: 'primary.main', fontWeight: 800 }}>
                          {user.name?.charAt(0).toUpperCase() || <PersonOutlineIcon />}
                        </Avatar>
                        <Typography variant="subtitle2" fontWeight={700}>{user.name}</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{user.email}</Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        {user.roles.map((role: string) => (
                          <Chip 
                            key={role} 
                            label={role.toUpperCase()} 
                            size="small" 
                            color={role === 'super_admin' ? 'secondary' : role === 'creator' ? 'primary' : 'default'}
                            sx={{ fontWeight: 800, fontSize: '0.6rem' }}
                          />
                        ))}
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Chip label="ACTIVE" size="small" color="success" variant="outlined" sx={{ fontWeight: 800, fontSize: '0.6rem' }} />
                    </TableCell>
                  </TableRow>
                ))}
                {users.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 10 }}>
                      <Typography color="text.disabled">No users found.</Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>
    </RequireAuth>
  );
}
