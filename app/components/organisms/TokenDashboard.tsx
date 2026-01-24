import { Card, CardContent, Typography, Grid, Box, Paper } from '@mui/material';
import { AutoAwesome, TrendingUp, History } from '@mui/icons-material';

interface TokenDashboardProps {
    totalTokens: number;
    weeklyTokens: number;
    monthlyTokens: number;
}

export default function TokenDashboard({ totalTokens, weeklyTokens, monthlyTokens }: TokenDashboardProps) {
    return (
        <Grid container spacing={2} sx={{ mb: 4 }}>
            {/* 총 토큰 (메인) */}
            <Grid item xs={12} md={4}>
                <Card sx={{
                    height: '100%',
                    background: 'linear-gradient(135deg, #FFD700 0%, #FFC107 100%)',
                    color: '#fff',
                    boxShadow: '0 4px 20px rgba(255, 193, 7, 0.3)'
                }}>
                    <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 4 }}>
                        <AutoAwesome sx={{ fontSize: 40, mb: 1, opacity: 0.8 }} />
                        <Typography variant="overline" fontWeight={600} sx={{ opacity: 0.9 }}>
                            나의 총 토큰
                        </Typography>
                        <Typography variant="h3" fontWeight={800}>
                            {totalTokens}
                        </Typography>
                        <Box sx={{ mt: 2, bgcolor: 'rgba(255,255,255,0.2)', px: 2, py: 0.5, borderRadius: 4 }}>
                            <Typography variant="caption" fontWeight={600}>
                                ✨ 멋진 성장을 응원해요!
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>

            {/* 주간 획득 */}
            <Grid item xs={6} md={4}>
                <Card sx={{ height: '100%' }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, color: 'primary.main' }}>
                            <TrendingUp sx={{ mr: 1 }} />
                            <Typography variant="subtitle2" fontWeight={700}>
                                이번 주 획득
                            </Typography>
                        </Box>
                        <Typography variant="h4" fontWeight={700} color="#2c3e50">
                            +{weeklyTokens}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            지난주보다 10% 더 모았어요!
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>

            {/* 이번 달 획득 */}
            <Grid item xs={6} md={4}>
                <Card sx={{ height: '100%' }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, color: 'secondary.main' }}>
                            <History sx={{ mr: 1 }} />
                            <Typography variant="subtitle2" fontWeight={700}>
                                이번 달 획득
                            </Typography>
                        </Box>
                        <Typography variant="h4" fontWeight={700} color="#2c3e50">
                            +{monthlyTokens}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            목표까지 50 토큰 남았어요
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
}
