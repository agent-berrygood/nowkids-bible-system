'use client';

import { useState, useEffect } from 'react';
import { Container, Box, Typography, Snackbar, Alert } from '@mui/material';
import PageHeader from '../components/molecules/PageHeader';
import DevotionCard from '../components/molecules/DevotionCard';
import LoadingSpinner from '../components/atoms/LoadingSpinner';
import DevotionTabs from '../components/molecules/DevotionTabs';
import SeedButton from '../components/molecules/SeedButton';
import { DailyDevotion, DayOfWeek } from '../types';
import { DevotionService } from '../lib/services/devotion';

// 샘플 데이터 (초기화용)
const sampleDevotions: Omit<DailyDevotion, 'id' | 'createdAt' | 'updatedAt'>[] = [
    {
        date: '2025-01-06',
        dayOfWeek: '월',
        passage: '시편 23:1 - 여호와는 나의 목자시니 내게 부족함이 없으리로다',
        content: `하나님께서 우리의 목자가 되어주신다는 것은 참으로 큰 축복입니다. 
목자는 양들을 돌보고, 먹이고, 보호하며, 인도합니다. 
우리도 하나님의 인도하심을 따라 오늘 하루를 살아갑시다.`,
        prayer: '하나님의 인도하심을 믿고 따르는 하루가 되게 하소서',
    },
    {
        date: '2025-01-07',
        dayOfWeek: '화',
        passage: '잠언 3:5-6 - 너는 마음을 다하여 여호와를 신뢰하고 네 명철을 의지하지 말라',
        content: `우리가 어려운 일을 만날 때, 우리의 생각만으로는 해결하기 어려울 때가 있습니다.
그럴 때 우리는 하나님을 전적으로 신뢰해야 합니다.
하나님께서 우리의 길을 인도해 주실 것입니다.`,
        prayer: '어려움 가운데 하나님을 더욱 의지하게 하소서',
    },
    {
        date: '2025-01-08',
        dayOfWeek: '수',
        passage: '빌립보서 4:13 - 내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라',
        content: `우리 자신의 힘으로는 할 수 없는 일도 
하나님의 능력으로는 할 수 있습니다.
오늘도 주님께 힘을 얻어 하루를 시작합시다.`,
        prayer: '주님의 능력으로 오늘도 승리하게 하소서',
    },
    {
        date: '2025-01-09',
        dayOfWeek: '목',
        passage: '마태복음 5:16 - 이같이 너희 빛이 사람 앞에 비치게 하여',
        content: `우리는 세상의 빛입니다. 
어두운 곳에 빛을 비추듯이, 
우리의 착한 행실로 주변 사람들에게 하나님의 사랑을 전합시다.`,
        prayer: '오늘 나의 말과 행동이 주님의 빛이 되게 하소서',
    },
    {
        date: '2025-01-10',
        dayOfWeek: '금',
        passage: '시편 118:24 - 이 날은 여호와께서 정하신 것이라 이 날에 우리가 즐거워하고 기뻐하리로다',
        content: `오늘이라는 날은 하나님께서 우리에게 주신 선물입니다.
즐거운 일이든 힘든 일이든, 
하나님께서 함께하시는 오늘을 감사하며 살아갑시다.`,
        prayer: '오늘 하루를 감사함으로 시작하게 하소서',
    },
    {
        date: '2025-01-11',
        dayOfWeek: '토',
        passage: '요한복음 3:16 - 하나님이 세상을 이처럼 사랑하사',
        content: `하나님께서는 우리를 너무나 사랑하셔서 
독생자 예수님을 보내주셨습니다.
이 큰 사랑에 감사하며, 우리도 다른 사람들을 사랑합시다.`,
        prayer: '하나님의 사랑을 깨닫고 나누는 자녀가 되게 하소서',
    },
];

export default function DailyDevotionPage() {
    const [selectedDay, setSelectedDay] = useState<DayOfWeek>('월');
    const [devotions, setDevotions] = useState<DailyDevotion[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

    const fetchDevotions = async () => {
        setIsLoading(true);
        try {
            const startDate = '2025-01-06';
            const endDate = '2025-01-11';
            const data = await DevotionService.getDevotions(startDate, endDate);
            setDevotions(data);
        } catch (error) {
            console.error(error);
            setSnackbar({ open: true, message: '묵상을 불러오는데 실패했습니다.', severity: 'error' });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchDevotions();
    }, []);

    const handleSeedData = async () => {
        if (!confirm('샘플 데이터로 초기화하시겠습니까?')) return;

        try {
            console.log('Seeding data...');
            await DevotionService.seedDevotions(sampleDevotions);
            setSnackbar({ open: true, message: '데이터가 초기화되었습니다.', severity: 'success' });
            fetchDevotions();
        } catch (error) {
            console.error('Seed error:', error);
            setSnackbar({ open: true, message: '데이터 초기화 실패', severity: 'error' });
        }
    };

    const selectedDevotion = devotions.find((d) => d.dayOfWeek === selectedDay);

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <PageHeader
                title="매일 묵상"
                subtitle="월요일부터 토요일까지 매일 말씀을 묵상해요"
            />

            <SeedButton
                isVisible={devotions.length === 0 && !isLoading}
                onSeed={handleSeedData}
            />

            <DevotionTabs
                selectedDay={selectedDay}
                onDayChange={setSelectedDay}
            />

            {isLoading ? (
                <LoadingSpinner message="묵상을 불러오는 중..." />
            ) : selectedDevotion ? (
                <DevotionCard devotion={selectedDevotion} />
            ) : (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary">
                        해당 요일의 묵상이 아직 준비되지 않았습니다.
                    </Typography>
                </Box>
            )}

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
            >
                <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
}
