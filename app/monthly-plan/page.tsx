'use client';

import { useState } from 'react';
import { Container, Box, Typography, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import PageHeader from '../components/molecules/PageHeader';
import MonthlyPlanTable from '../components/organisms/MonthlyPlanTable';
import LoadingSpinner from '../components/atoms/LoadingSpinner';
import { MonthlyPlan } from '../types';

/**
 * MonthlyPlanPage - 월간 교육계획 페이지
 */

// TODO: Google Apps Script API에서 데이터 가져오기
// 현재는 샘플 데이터 사용
const samplePlans: MonthlyPlan[] = [
    {
        id: '1',
        yearMonth: '2025-01',
        week: 1,
        theme: '새해 다짐',
        scripture: '시편 1:1-3',
        activities: '새해 목표 카드 만들기, 찬양과 율동',
    },
    {
        id: '2',
        yearMonth: '2025-01',
        week: 2,
        theme: '하나님의 사랑',
        scripture: '요한복음 3:16',
        activities: '사랑의 편지 쓰기, 그룹 토의',
    },
    {
        id: '3',
        yearMonth: '2025-01',
        week: 3,
        theme: '감사의 마음',
        scripture: '데살로니가전서 5:16-18',
        activities: '감사 일기 작성, 감사 릴레이',
    },
    {
        id: '4',
        yearMonth: '2025-01',
        week: 4,
        theme: '섬김의 실천',
        scripture: '마가복음 10:45',
        activities: '봉사 활동 계획, 역할극',
    },
];

export default function MonthlyPlanPage() {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;

    const [selectedYear, setSelectedYear] = useState(currentYear);
    const [selectedMonth, setSelectedMonth] = useState(currentMonth);
    const [isLoading] = useState(false);

    // 년도 옵션 (현재 년도 ±2년)
    const yearOptions = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);

    // 월 옵션
    const monthOptions = Array.from({ length: 12 }, (_, i) => i + 1);

    // 선택된 년월에 해당하는 데이터 필터링
    const selectedYearMonth = `${selectedYear}-${String(selectedMonth).padStart(2, '0')}`;
    const filteredPlans = samplePlans.filter(
        (plan) => plan.yearMonth === selectedYearMonth
    );

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <PageHeader
                title="월간 교육계획"
                subtitle="소년부 월간 교육 계획을 확인하세요"
            />

            {/* 년월 선택 필터 */}
            <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                <FormControl sx={{ minWidth: 120 }}>
                    <InputLabel>년도</InputLabel>
                    <Select
                        value={selectedYear}
                        label="년도"
                        onChange={(e) => setSelectedYear(Number(e.target.value))}
                    >
                        {yearOptions.map((year) => (
                            <MenuItem key={year} value={year}>
                                {year}년
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl sx={{ minWidth: 120 }}>
                    <InputLabel>월</InputLabel>
                    <Select
                        value={selectedMonth}
                        label="월"
                        onChange={(e) => setSelectedMonth(Number(e.target.value))}
                    >
                        {monthOptions.map((month) => (
                            <MenuItem key={month} value={month}>
                                {month}월
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <Box sx={{ flexGrow: 1 }} />

                <Typography
                    variant="h6"
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        color: 'primary.main',
                        fontWeight: 700,
                    }}
                >
                    {selectedYear}년 {selectedMonth}월
                </Typography>
            </Box>

            {/* 로딩 및 데이터 표시 */}
            {isLoading ? (
                <LoadingSpinner message="교육계획을 불러오는 중..." />
            ) : (
                <MonthlyPlanTable plans={filteredPlans} yearMonth={selectedYearMonth} />
            )}
        </Container>
    );
}
