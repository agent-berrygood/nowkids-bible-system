import { Box, CircularProgress, Typography } from '@mui/material';

/**
 * LoadingSpinner Component (Atom)
 * 로딩 상태를 표시하는 컴포넌트
 */

interface LoadingSpinnerProps {
    message?: string;
    size?: number;
}

export default function LoadingSpinner({
    message = '로딩 중...',
    size = 40,
}: LoadingSpinnerProps) {
    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            gap={2}
            py={4}
        >
            <CircularProgress size={size} />
            {message && (
                <Typography variant="body2" color="text.secondary">
                    {message}
                </Typography>
            )}
        </Box>
    );
}
