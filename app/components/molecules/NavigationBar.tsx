'use client';

import { AppBar, Toolbar, Typography, Box, IconButton } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import Link from 'next/link';
import { NAVIGATION_ITEMS } from '@/app/lib/constants';
import { useState, useEffect } from 'react';
import TokenBadge from '../atoms/TokenBadge';
import { StudentService } from '@/app/lib/services/student';

/**
 * NavigationBar Component (Molecule)
 * 애플리케이션 상단 네비게이션 바
 */

export default function NavigationBar() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [tokens, setTokens] = useState(0);

    useEffect(() => {
        // 클라이언트 사이드에서 로그인 상태 확인
        const checkLoginStatus = async () => {
            const studentId = localStorage.getItem('studentId');
            if (studentId) {
                try {
                    const student = await StudentService.getStudent(studentId as string);
                    if (student) {
                        setIsLoggedIn(true);
                        setTokens(student.totalTokens);
                    }
                } catch (e) {
                    console.error('Failed to fetch student info', e);
                }
            }
        };

        checkLoginStatus();

        // 커스텀 이벤트를 통한 토큰 업데이트 리스닝 (선택 사항)
        const handleTokenUpdate = () => checkLoginStatus();
        window.addEventListener('tokenUpdated', handleTokenUpdate);

        return () => {
            window.removeEventListener('tokenUpdated', handleTokenUpdate);
        };
    }, []);

    const handleLogout = () => {
        if (confirm('로그아웃 하시겠습니까?')) {
            localStorage.removeItem('studentId');
            setIsLoggedIn(false);
            window.location.href = '/login';
        }
    };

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
                        display: 'flex',
                        alignItems: 'center',
                    }}
                >
                    NowKids Online
                </Typography>

                <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, alignItems: 'center' }}>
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

                    {/* 토큰 뱃지 및 로그인/로그아웃 버튼 */}
                    {isLoggedIn ? (
                        <>
                            <Box sx={{ ml: 2 }}>
                                <TokenBadge amount={tokens} size="small" />
                            </Box>
                            <Box
                                onClick={handleLogout}
                                sx={{
                                    cursor: 'pointer',
                                    ml: 1,
                                    fontSize: '0.9rem',
                                    opacity: 0.9,
                                    '&:hover': { textDecoration: 'underline' }
                                }}
                            >
                                로그아웃
                            </Box>
                        </>
                    ) : (
                        <Typography
                            component={Link}
                            href="/login"
                            sx={{
                                color: 'white',
                                textDecoration: 'none',
                                fontWeight: 600,
                                border: '1px solid rgba(255,255,255,0.5)',
                                px: 2,
                                py: 0.5,
                                borderRadius: 4,
                                ml: 2,
                                '&:hover': {
                                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                }
                            }}
                        >
                            로그인
                        </Typography>
                    )}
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
