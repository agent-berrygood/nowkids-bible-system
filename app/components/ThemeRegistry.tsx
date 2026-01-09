'use client';

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import theme from '../theme/theme';

// Create emotion cache for MUI v5
const cache = createCache({ key: 'css', prepend: true });

/**
 * ThemeRegistry Component (Client)
 * MUI 테마와 스타일링을 제공하는 클라이언트 컴포넌트
 */

export default function ThemeRegistry({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <CacheProvider value={cache}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </CacheProvider>
    );
}
