import { Box, Typography, IconButton } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useRouter } from 'next/navigation';

/**
 * PageHeader Component (Molecule)
 * 페이지 상단 헤더 (제목, 서브타이틀, 뒤로가기 버튼)
 */

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    backButton?: boolean;
}

export default function PageHeader({
    title,
    subtitle,
    backButton = false,
}: PageHeaderProps) {
    const router = useRouter();

    return (
        <Box
            sx={{
                mb: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
            }}
        >
            {backButton && (
                <IconButton
                    onClick={() => router.back()}
                    sx={{
                        backgroundColor: 'background.paper',
                        '&:hover': {
                            backgroundColor: 'action.hover',
                        },
                    }}
                >
                    <ArrowBack />
                </IconButton>
            )}

            <Box>
                <Typography variant="h4" component="h1" fontWeight={700}>
                    {title}
                </Typography>
                {subtitle && (
                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        {subtitle}
                    </Typography>
                )}
            </Box>
        </Box>
    );
}
