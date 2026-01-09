import {
    Box,
    Card,
    CardContent,
    Typography,
    Stack,
    Chip,
} from '@mui/material';
import { Notifications as NotificationIcon } from '@mui/icons-material';
import { WeeklyNotice } from '@/app/types';
import dayjs from 'dayjs';

/**
 * WeeklyNoticeCard Component (Molecule)
 * 주간 알림장 카드 컴포넌트
 */

interface WeeklyNoticeCardProps {
    notice: WeeklyNotice;
}

export default function WeeklyNoticeCard({ notice }: WeeklyNoticeCardProps) {
    const formattedDate = dayjs(notice.date).format('YYYY년 MM월 DD일');

    return (
        <Card
            elevation={2}
            sx={{
                transition: 'all 0.3s',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                },
            }}
        >
            <CardContent>
                <Stack spacing={2}>
                    {/* 헤더 */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <NotificationIcon color="secondary" />
                        <Typography variant="caption" color="text.secondary">
                            {formattedDate}
                        </Typography>
                    </Box>

                    {/* 제목 */}
                    <Typography variant="h6" component="h3" fontWeight={700}>
                        {notice.title}
                    </Typography>

                    {/* 내용 */}
                    <Typography variant="body2" color="text.secondary">
                        {notice.content}
                    </Typography>

                    {/* 준비물 (있는 경우만) */}
                    {notice.materials && (
                        <Box>
                            <Chip
                                label={`준비물: ${notice.materials}`}
                                size="small"
                                color="primary"
                                variant="outlined"
                            />
                        </Box>
                    )}
                </Stack>
            </CardContent>
        </Card>
    );
}
