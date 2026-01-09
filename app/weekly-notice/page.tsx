'use client';

import { useState } from 'react';
import { Container, Grid, Box, Typography } from '@mui/material';
import PageHeader from '../components/molecules/PageHeader';
import WeeklyNoticeCard from '../components/molecules/WeeklyNoticeCard';
import LoadingSpinner from '../components/atoms/LoadingSpinner';
import { WeeklyNotice } from '../types';

/**
 * WeeklyNoticePage - 주간 알림장 페이지
 */

// TODO: Google Apps Script API에서 데이터 가져오기
// 현재는 샘플 데이터 사용
const sampleNotices: WeeklyNotice[] = [
    {
        id: '1',
        date: '2025-01-05',
        title: '이번 주 소년부 모임 안내',
        content: '이번 주는 새해 첫 모임입니다! 새로운 친구들을 환영하며 함께 찬양하고 말씀을 나눌 예정이에요.',
        materials: '성경, 필기도구',
    },
    {
        id: '2',
        date: '2025-01-12',
        title: '겨울 특별 활동 안내',
        content: '겨울 특별 활동으로 눈사람 만들기와 따뜻한 코코아 파티를 준비했어요. 따뜻하게 입고 오세요!',
        materials: '장갑, 목도리, 여벌 옷',
    },
    {
        id: '3',
        date: '2025-01-19',
        title: '말씀 암송 대회',
        content: '이번 주는 월간 말씀 암송 대회가 있습니다. 시편 23편을 암송해 오세요. 상품도 준비되어 있어요!',
    },
    {
        id: '4',
        date: '2025-01-26',
        title: '부모님과 함께하는 주일',
        content: '이번 주는 부모님과 함께하는 특별 주일입니다. 가족과 함께 참석해주세요.',
        materials: '가족 사진 1장',
    },
];

export default function WeeklyNoticePage() {
    const [isLoading] = useState(false);

    // 날짜순으로 정렬 (최신순)
    const sortedNotices = [...sampleNotices].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <PageHeader
                title="주간 알림장"
                subtitle="이번 주 알림사항과 준비물을 확인하세요"
            />

            {isLoading ? (
                <LoadingSpinner message="알림장을 불러오는 중..." />
            ) : sortedNotices.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary">
                        현재 등록된 알림이 없습니다.
                    </Typography>
                </Box>
            ) : (
                <Grid container spacing={3}>
                    {sortedNotices.map((notice) => (
                        <Grid item xs={12} md={6} key={notice.id}>
                            <WeeklyNoticeCard notice={notice} />
                        </Grid>
                    ))}
                </Grid>
            )}
        </Container>
    );
}
