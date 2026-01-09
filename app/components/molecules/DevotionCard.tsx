import {
    Card,
    CardContent,
    Typography,
    Box,
    Divider,
    Chip,
    Stack,
} from '@mui/material';
import { MenuBook, CalendarToday, Favorite } from '@mui/icons-material';
import { DailyDevotion } from '@/app/types';
import dayjs from 'dayjs';

/**
 * DevotionCard Component (Molecule)
 * 매일 묵상 카드 컴포넌트
 */

interface DevotionCardProps {
    devotion: DailyDevotion;
}

export default function DevotionCard({ devotion }: DevotionCardProps) {
    const formattedDate = dayjs(devotion.date).format('YYYY년 MM월 DD일');

    return (
        <Card
            elevation={3}
            sx={{
                height: '100%',
                background: 'linear-gradient(135deg, #E8F5E9 0%, #E3F2FD 100%)',
            }}
        >
            <CardContent sx={{ p: 4 }}>
                <Stack spacing={3}>
                    {/* 헤더 */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <MenuBook sx={{ fontSize: 40, color: 'primary.main' }} />
                        <Box>
                            <Typography variant="h5" fontWeight={700} color="primary.main">
                                매일 묵상
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                                <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                                <Typography variant="body2" color="text.secondary">
                                    {formattedDate} ({devotion.dayOfWeek})
                                </Typography>
                            </Box>
                        </Box>
                    </Box>

                    <Divider />

                    {/* 본문 (성경 구절) */}
                    <Box>
                        <Typography
                            variant="caption"
                            color="primary.main"
                            fontWeight={600}
                            sx={{ textTransform: 'uppercase' }}
                        >
                            오늘의 말씀
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{
                                mt: 1,
                                p: 2,
                                backgroundColor: 'white',
                                borderRadius: 2,
                                borderLeft: '4px solid',
                                borderColor: 'primary.main',
                            }}
                        >
                            {devotion.passage}
                        </Typography>
                    </Box>

                    {/* 묵상 내용 */}
                    <Box>
                        <Typography
                            variant="caption"
                            color="success.main"
                            fontWeight={600}
                            sx={{ textTransform: 'uppercase' }}
                        >
                            묵상
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                mt: 1,
                                lineHeight: 1.8,
                                whiteSpace: 'pre-line',
                            }}
                        >
                            {devotion.content}
                        </Typography>
                    </Box>

                    {/* 기도 제목 */}
                    <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <Favorite sx={{ fontSize: 18, color: 'error.main' }} />
                            <Typography
                                variant="caption"
                                color="error.main"
                                fontWeight={600}
                                sx={{ textTransform: 'uppercase' }}
                            >
                                기도 제목
                            </Typography>
                        </Box>
                        <Chip
                            label={devotion.prayer}
                            sx={{
                                backgroundColor: 'white',
                                fontWeight: 500,
                                px: 1,
                            }}
                        />
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    );
}
