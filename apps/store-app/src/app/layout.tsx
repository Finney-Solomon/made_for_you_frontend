import type { Metadata } from 'next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { CssBaseline, AppBar, Toolbar, Typography, Container, Button, Box } from '@mui/material';
import ReduxProvider from '../redux/provider';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'MadeForYou Store',
  description: 'MadeForYou multi-app platform'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <ReduxProvider>
            <CssBaseline />
            <AppBar position="static">
              <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>MadeForYou Store</Typography>
                <Button color="inherit" component={Link} href="/">Home</Button>
              </Toolbar>
            </AppBar>
            <Container sx={{ py: 4 }}>
              <Box sx={{ display: 'grid', gap: 3 }}>
                {children}
              </Box>
            </Container>
          </ReduxProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
