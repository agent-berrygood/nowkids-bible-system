'use client';

import { AppBar, Toolbar, Typography, Box, IconButton } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import Link from 'next/link';
import { NAVIGATION_ITEMS } from '@/app/lib/constants';

/**
 * NavigationBar Component (Molecule)
 * 애플리케이션 상단 네비게이션 바
 */

export default function NavigationBar() {
    return (
        <AppBar position="sticky" color="primary">
            <Toolbar>
                <Typography
                    variant="h6"
                    component={Link}
                    href="/"
                    sx={{
                        flexGrow: 1,
                        textDecoration: 'none',
                        color: 'inherit',
                        fontWeight: 700,
                    }}
                >
                    NowKids Online
                </Typography>

                <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
                    {NAVIGATION_ITEMS.map((item) => (
                        <Typography
                            key={item.path}
                            component={Link}
                            href={item.path}
                            sx={{
                                color: 'inherit',
                                textDecoration: 'none',
                                px: 2,
                                py: 1,
                                borderRadius: 1,
                                transition: 'background-color 0.2s',
                                '&:hover': {
                                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                },
                            }}
                        >
                            {item.label}
                        </Typography>
                    ))}
                </Box>

                <IconButton
                    color="inherit"
                    sx={{ display: { xs: 'flex', md: 'none' } }}
                >
                    <MenuIcon />
                </IconButton>
            </Toolbar>
        </AppBar>
    );
}
