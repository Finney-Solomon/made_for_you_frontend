import type { Metadata } from 'next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { Box } from '@mui/material';
import ReduxProvider from '../redux/provider';
import Topnav from '../components/Topnav';
import SessionBoot from '../components/SessionBoot';
import ThemeRegistry from '../theme/ThemeRegistry';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'MadeForYou Marketplace',
  description: 'Discover unique handcrafted products from independent artisans and creators.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <ThemeRegistry>
            <ReduxProvider>
              <SessionBoot />
              <Topnav />
              <Box component="main" sx={{ minHeight: '80vh' }}>
                {children}
              </Box>
              <Footer />
            </ReduxProvider>
          </ThemeRegistry>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
