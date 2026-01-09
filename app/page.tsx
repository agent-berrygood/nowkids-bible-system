'use client';

import { Box, Container, Grid, Typography, CardContent } from '@mui/material';
import {
  CalendarMonth,
  Notifications,
  MenuBook,
} from '@mui/icons-material';
import CustomCard from './components/atoms/CustomCard';
import Link from 'next/link';

/**
 * HomePage - Main Dashboard
 * 소년부 시스템 메인 대시보드
 */

const features = [
  {
    title: '월간 교육계획',
    description: '이번 달 소년부 교육 계획을 확인하세요',
    icon: CalendarMonth,
    href: '/monthly-plan',
    color: '#4A90E2',
  },
  {
    title: '주간 알림장',
    description: '이번 주 알림사항과 준비물을 확인하세요',
    icon: Notifications,
    href: '/weekly-notice',
    color: '#FFB84D',
  },
  {
    title: '매일 묵상',
    description: '월요일부터 토요일까지 매일 묵상',
    icon: MenuBook,
    href: '/daily-devotion',
    color: '#48BB78',
  },
];

export default function HomePage() {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Hero Section */}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography
          variant="h2"
          component="h1"
          fontWeight={800}
          gutterBottom
          sx={{
            background: 'linear-gradient(135deg, #4A90E2 0%, #48BB78 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          NowKids Online
        </Typography>
        <Typography
          variant="h5"
          color="text.secondary"
          sx={{ mt: 2, fontWeight: 400 }}
        >
          소년부와 함께하는 신나는 신앙 여정! 🙏
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
          4학년 · 5학년 · 6학년
        </Typography>
      </Box>

      {/* Feature Cards */}
      <Grid container spacing={4}>
        {features.map((feature) => (
          <Grid item xs={12} md={4} key={feature.title}>
            <CustomCard
              component={Link}
              href={feature.href}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'all 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                },
              }}
            >
              <CardContent
                sx={{
                  flexGrow: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  p: 4,
                }}
              >
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    backgroundColor: `${feature.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 3,
                  }}
                >
                  <feature.icon
                    sx={{ fontSize: 48, color: feature.color }}
                  />
                </Box>
                <Typography
                  variant="h5"
                  component="h2"
                  fontWeight={700}
                  gutterBottom
                >
                  {feature.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </CustomCard>
          </Grid>
        ))}
      </Grid>

      {/* Welcome Message */}
      <Box
        sx={{
          mt: 8,
          p: 4,
          borderRadius: 3,
          background: 'linear-gradient(135deg, #E3F2FD 0%, #E8F5E9 100%)',
          textAlign: 'center',
        }}
      >
        <Typography variant="h6" fontWeight={600} gutterBottom>
          환영합니다! 👋
        </Typography>
        <Typography variant="body1" color="text.secondary">
          소년부 친구들, 선생님들! 이곳에서 매주 교육 계획과 알림장,
          그리고 매일 묵상을 확인할 수 있어요.
        </Typography>
      </Box>
    </Container>
  );
}
