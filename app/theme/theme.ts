'use client';

import { createTheme } from '@mui/material/styles';

/**
 * NowKids Online - MUI Theme Configuration
 * 소년부(4-6학년)에 적합한 밝고 친근한 테마
 */

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#4A90E2',
            light: '#7AB3F5',
            dark: '#2B6CB0',
            contrastText: '#FFFFFF',
        },
        secondary: {
            main: '#FFB84D',
            light: '#FFC97A',
            dark: '#E69A2E',
            contrastText: '#FFFFFF',
        },
        success: {
            main: '#48BB78',
            light: '#68D391',
            dark: '#38A169',
        },
        info: {
            main: '#4299E1',
            light: '#63B3ED',
            dark: '#3182CE',
        },
        warning: {
            main: '#ED8936',
            light: '#F6AD55',
            dark: '#DD6B20',
        },
        error: {
            main: '#F56565',
            light: '#FC8181',
            dark: '#E53E3E',
        },
        background: {
            default: '#F7FAFC',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#2D3748',
            secondary: '#4A5568',
        },
    },
    typography: {
        fontFamily: [
            '-apple-system',
            'BlinkMacSystemFont',
            '"Segoe UI"',
            'Roboto',
            'Arial',
            'sans-serif',
            '"Malgun Gothic"',
            '"맑은 고딕"',
        ].join(','),
        h1: {
            fontSize: '2.5rem',
            fontWeight: 700,
        },
        h2: {
            fontSize: '2rem',
            fontWeight: 700,
        },
        h3: {
            fontSize: '1.75rem',
            fontWeight: 600,
        },
        h4: {
            fontSize: '1.5rem',
            fontWeight: 600,
        },
        h5: {
            fontSize: '1.25rem',
            fontWeight: 600,
        },
        h6: {
            fontSize: '1rem',
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 12,
    },
});

export default theme;
