import type { Metadata } from 'next';
import { Box } from '@mui/material';
import ThemeRegistry from './components/ThemeRegistry';
import NavigationBar from './components/molecules/NavigationBar';
import './globals.css';

export const metadata: Metadata = {
  title: 'NowKids Online - 소년부',
  description: '교회 소년부 (4-6학년) 온라인 시스템',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <ThemeRegistry>
          <NavigationBar />
          <Box component="main" sx={{ minHeight: 'calc(100vh - 64px)' }}>
            {children}
          </Box>
        </ThemeRegistry>
      </body>
    </html>
  );
}
