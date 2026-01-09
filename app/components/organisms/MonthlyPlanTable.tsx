import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    Box,
} from '@mui/material';
import { MonthlyPlan } from '@/app/types';

/**
 * MonthlyPlanTable Component (Organism)
 * 월간 교육계획을 표시하는 테이블 컴포넌트
 */

interface MonthlyPlanTableProps {
    plans: MonthlyPlan[];
    yearMonth: string; // YYYY-MM 형식
}

export default function MonthlyPlanTable({
    plans,
    yearMonth,
}: MonthlyPlanTableProps) {
    if (plans.length === 0) {
        return (
            <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h6" color="text.secondary">
                    해당 월의 교육계획이 없습니다.
                </Typography>
            </Box>
        );
    }

    return (
        <TableContainer component={Paper} elevation={2}>
            <Table>
                <TableHead>
                    <TableRow sx={{ backgroundColor: 'primary.main' }}>
                        <TableCell sx={{ color: 'white', fontWeight: 700, width: '10%' }}>
                            주차
                        </TableCell>
                        <TableCell sx={{ color: 'white', fontWeight: 700, width: '25%' }}>
                            주제
                        </TableCell>
                        <TableCell sx={{ color: 'white', fontWeight: 700, width: '25%' }}>
                            성경구절
                        </TableCell>
                        <TableCell sx={{ color: 'white', fontWeight: 700, width: '40%' }}>
                            활동내용
                        </TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {plans.map((plan) => (
                        <TableRow
                            key={plan.id}
                            sx={{
                                '&:hover': {
                                    backgroundColor: 'action.hover',
                                },
                            }}
                        >
                            <TableCell>
                                <Typography variant="body1" fontWeight={600}>
                                    {plan.week}주차
                                </Typography>
                            </TableCell>
                            <TableCell>
                                <Typography variant="body1">{plan.theme}</Typography>
                            </TableCell>
                            <TableCell>
                                <Typography variant="body2" color="text.secondary">
                                    {plan.scripture}
                                </Typography>
                            </TableCell>
                            <TableCell>
                                <Typography variant="body2">{plan.activities}</Typography>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
