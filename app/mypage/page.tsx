'use client';

import { useState, useEffect } from 'react';
import { Container, Box, Typography, Paper, Grid, Tabs, Tab, Avatar, Button } from '@mui/material';
import PageHeader from '../components/molecules/PageHeader';
import TokenDashboard from '../components/organisms/TokenDashboard';
import AIMeditationCard from '../components/molecules/AIMeditationCard';
import RolePlayCard from '../components/molecules/RolePlayCard';
import LoadingSpinner from '../components/atoms/LoadingSpinner';
import { StudentService } from '../lib/services/student';
import { MeditationService } from '../lib/services/meditation';
import { RolePlayService } from '../lib/services/roleplay';
import { useRouter } from 'next/navigation';
import { Student, AIMeditationLog, RolePlayScript } from '../types';

export default function MyPage() {
    const router = useRouter();
    const [student, setStudent] = useState<Student | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [tabValue, setTabValue] = useState(0);

    // 활동 이력
    const [meditationLogs, setMeditationLogs] = useState<AIMeditationLog[]>([]);
    const [rolePlayScripts, setRolePlayScripts] = useState<RolePlayScript[]>([]);

    useEffect(() => {
        const storedId = localStorage.getItem('studentId');
        if (!storedId) {
            router.push('/login');
            return;
        }

        const fetchData = async () => {
            try {
                // 1. 학생 정보
                const studentData = await StudentService.getStudent(storedId);
                setStudent(studentData);

                // 2. 묵상 이력
                const logs = await MeditationService.getMeditationLogs(storedId);
                setMeditationLogs(logs);

                // 3. 역할극 이력
                const scripts = await RolePlayService.getMyScripts(storedId);
                setRolePlayScripts(scripts);

            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [router]);

    const handleLogout = () => {
        if (confirm('정말 로그아웃 하시겠습니까?')) {
            localStorage.removeItem('studentId');
            window.location.href = '/login';
        }
    };

    if (isLoading) return <LoadingSpinner />;
    if (!student) return null;

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <PageHeader title="마이 페이지" subtitle="나의 성장 기록을 확인해보세요" />

            {/* 프로필 섹션 */}
            <Paper elevation={0} sx={{ p: 4, mb: 4, bgcolor: '#f8f9fa', borderRadius: 4, display: 'flex', alignItems: 'center' }}>
                <Avatar
                    sx={{ width: 80, height: 80, bgcolor: 'primary.main', fontSize: 32, fontWeight: 'bold' }}
                >
                    {student.name[0]}
                </Avatar>
                <Box sx={{ ml: 3, flexGrow: 1 }}>
                    <Typography variant="h5" fontWeight={700} gutterBottom>
                        {student.grade}학년 {student.class} {student.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        가입일: {student.createdAt ? new Date(student.createdAt).toLocaleDateString() : '-'}
                    </Typography>
                </Box>
                <Button variant="outlined" color="error" onClick={handleLogout}>
                    로그아웃
                </Button>
            </Paper>

            {/* 토큰 대시보드 */}
            <TokenDashboard
                totalTokens={student.totalTokens}
                weeklyTokens={15} // TODO: 실제 계산 로직 구현 필요
                monthlyTokens={65} // TODO: 실제 계산 로직 구현 필요
            />

            {/* 활동 이력 탭 */}
            <Box sx={{ width: '100%', typography: 'body1' }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                    <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)}>
                        <Tab label={`AI 묵상 기록 (${meditationLogs.length})`} />
                        <Tab label={`나의 역할극 (${rolePlayScripts.length})`} />
                    </Tabs>
                </Box>

                {/* 탭 1: AI 묵상 */}
                {tabValue === 0 && (
                    <Grid container spacing={2}>
                        {meditationLogs.length === 0 ? (
                            <Box sx={{ width: '100%', py: 4, textAlign: 'center' }}>
                                <Typography color="text.secondary">아직 작성한 묵상이 없어요.</Typography>
                            </Box>
                        ) : (
                            meditationLogs.map((log) => (
                                <Grid item xs={12} key={log.id}>
                                    <AIMeditationCard
                                        response={log.aiResponse}
                                        scripture={log.scripture}
                                        date={log.createdAt ? new Date(log.createdAt).toLocaleDateString() : ''}
                                        isSaved={true}
                                    />
                                </Grid>
                            ))
                        )}
                    </Grid>
                )}

                {/* 탭 2: 역할극 */}
                {tabValue === 1 && (
                    <Box>
                        {rolePlayScripts.length === 0 ? (
                            <Box sx={{ width: '100%', py: 4, textAlign: 'center' }}>
                                <Typography color="text.secondary">아직 만든 역할극이 없어요.</Typography>
                            </Box>
                        ) : (
                            rolePlayScripts.map((script) => (
                                <RolePlayCard key={script.id} script={script} />
                            ))
                        )}
                    </Box>
                )}
            </Box>
        </Container>
    );
}
