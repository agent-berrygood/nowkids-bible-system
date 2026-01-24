'use client';

import { useState, useEffect } from 'react';
import {
    Container,
    Box,
    Typography,
    ToggleButtonGroup,
    ToggleButton,
    Paper,
    Button,
    Alert,
    Snackbar,
} from '@mui/material';
import PageHeader from '../components/molecules/PageHeader';
import DevotionCard from '../components/molecules/DevotionCard';
import LoadingSpinner from '../components/atoms/LoadingSpinner';
import { DailyDevotion, DayOfWeek } from '../types';
import { DAYS_OF_WEEK } from '../lib/constants';
import { DevotionService } from '../lib/services/devotion';
import dayjs from 'dayjs';
import {
    TextField,
    Divider,
    Card,
    CardContent,
    Stack,
    CircularProgress
} from '@mui/material';
import { AutoAwesome, TheaterComedy, Send } from '@mui/icons-material';
import AIMeditationCard from '../components/molecules/AIMeditationCard';
import { GeminiService } from '../lib/services/gemini';
import { StudentService } from '../lib/services/student';
import { useRouter } from 'next/navigation';

/**
 * DailyDevotionPage - 매일 묵상 페이지
 */

// 샘플 데이터 (초기화용)
const sampleDevotions: Omit<DailyDevotion, 'id' | 'createdAt' | 'updatedAt'>[] = [
    {
        date: '2025-01-06',
        dayOfWeek: '월',
        passage: '시편 23:1 - 여호와는 나의 목자시니 내게 부족함이 없으리로다',
        content: `하나님께서 우리의 목자가 되어주신다는 것은 참으로 큰 축복입니다. 
목자는 양들을 돌보고, 먹이고, 보호하며, 인도합니다. 
우리도 하나님의 인도하심을 따라 오늘 하루를 살아갑시다.`,
        question: '오늘 하루, 하나님이 나의 목자라고 느꼈던 순간은 언제인가요?',
        prayer: '하나님의 인도하심을 믿고 따르는 하루가 되게 하소서',
    },
    {
        date: '2025-01-07',
        dayOfWeek: '화',
        passage: '잠언 3:5-6 - 너는 마음을 다하여 여호와를 신뢰하고 네 명철을 의지하지 말라',
        content: `우리가 어려운 일을 만날 때, 우리의 생각만으로는 해결하기 어려울 때가 있습니다.
그럴 때 우리는 하나님을 전적으로 신뢰해야 합니다.
하나님께서 우리의 길을 인도해 주실 것입니다.`,
        question: '내 생각대로 하려다 실패했던 경험이 있나요? 하나님께 맡기면 어떻게 달라질까요?',
        prayer: '어려움 가운데 하나님을 더욱 의지하게 하소서',
    },
    {
        date: '2025-01-08',
        dayOfWeek: '수',
        passage: '빌립보서 4:13 - 내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라',
        content: `우리 자신의 힘으로는 할 수 없는 일도 
하나님의 능력으로는 할 수 있습니다.
오늘도 주님께 힘을 얻어 하루를 시작합시다.`,
        question: '혼자서는 힘들지만 예수님이 도와주셔서 해냈던 일이 있다면 나누어주세요.',
        prayer: '주님의 능력으로 오늘도 승리하게 하소서',
    },
    {
        date: '2025-01-09',
        dayOfWeek: '목',
        passage: '마태복음 5:16 - 이같이 너희 빛이 사람 앞에 비치게 하여',
        content: `우리는 세상의 빛입니다. 
어두운 곳에 빛을 비추듯이, 
우리의 착한 행실로 주변 사람들에게 하나님의 사랑을 전합시다.`,
        question: '오늘 학교나 학원에서 친구를 도와주거나 양보한 일이 있나요?',
        prayer: '오늘 나의 말과 행동이 주님의 빛이 되게 하소서',
    },
    {
        date: '2025-01-10',
        dayOfWeek: '금',
        passage: '시편 118:24 - 이 날은 여호와께서 정하신 것이라 이 날에 우리가 즐거워하고 기뻐하리로다',
        content: `오늘이라는 날은 하나님께서 우리에게 주신 선물입니다.
즐거운 일이든 힘든 일이든, 
하나님께서 함께하시는 오늘을 감사하며 살아갑시다.`,
        question: '오늘 하루 중 가장 감사하고 기뻤던 일은 무엇인가요?',
        prayer: '오늘 하루를 감사함으로 시작하게 하소서',
    },
    {
        date: '2025-01-11',
        dayOfWeek: '토',
        passage: '요한복음 3:16 - 하나님이 세상을 이처럼 사랑하사',
        content: `하나님께서는 우리를 너무나 사랑하셔서 
독생자 예수님을 보내주셨습니다.
이 큰 사랑에 감사하며, 우리도 다른 사람들을 사랑합시다.`,
        question: '하나님의 사랑을 친구나 가족에게 어떻게 전할 수 있을까요?',
        prayer: '하나님의 사랑을 깨닫고 나누는 자녀가 되게 하소서',
    },
];


export default function DailyDevotionPage() {
    const router = useRouter();
    const [selectedDay, setSelectedDay] = useState<DayOfWeek>('월');
    const [devotions, setDevotions] = useState<DailyDevotion[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

    // AI Feedback State
    const [answer, setAnswer] = useState('');
    const [isAiLoading, setIsAiLoading] = useState(false);
    const [aiResult, setAiResult] = useState<{ response: string; scripture?: string } | null>(null);
    const [studentId, setStudentId] = useState<string | null>(null);

    useEffect(() => {
        const storedId = localStorage.getItem('studentId');
        if (storedId) setStudentId(storedId);
        fetchDevotions();
    }, []);

    // 선택된 요일이 바뀌면 입력 초기화
    useEffect(() => {
        setAnswer('');
        setAiResult(null);
    }, [selectedDay]);

    // 이번 주 묵상 가져오기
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

    // 데이터 초기화 (Seed)
    const handleSeedData = async () => {
        if (!confirm('샘플 데이터로 초기화하시겠습니까?')) return;
        try {
            await DevotionService.seedDevotions(sampleDevotions);
            setSnackbar({ open: true, message: '데이터가 초기화되었습니다.', severity: 'success' });
            fetchDevotions();
        } catch (error) {
            console.error(error);
            setSnackbar({ open: true, message: '데이터 초기화 실패', severity: 'error' });
        }
    };

    // AI 피드백 받기
    const handleGetFeedback = async () => {
        if (!answer.trim()) return;
        if (!studentId) {
            alert('로그인이 필요합니다.');
            router.push('/login');
            return;
        }

        setIsAiLoading(true);
        try {
            // 프롬프트 구성: 묵상 질문 + 사용자 답변
            const prompt = `
                [묵상 질문]: ${selectedDevotion?.question}
                [나의 묵상]: ${answer}
                
                위 내용에 대해 초등학생 눈높이에서 공감해주고 격려해주는 따뜻한 피드백을 해줘.
            `;

            const result = await GeminiService.generateMeditation(prompt);
            setAiResult(result);

            // 토큰 보상 (API 호출 성공 시)
            await StudentService.updateTokens(studentId, 10, '매일 묵상 완료');
            window.dispatchEvent(new Event('tokenUpdated'));
            setSnackbar({ open: true, message: '참 잘했어요! 10 토큰을 받았어요 🎉', severity: 'success' });

        } catch (error) {
            console.error(error);
            setSnackbar({ open: true, message: 'AI 선생님 연결에 실패했어요.', severity: 'error' });
            // Mock fallback if needed
        } finally {
            setIsAiLoading(false);
        }
    };

    const handleGoToRolePlay = () => {
        if (!selectedDevotion) return;
        // 쿼리 파라미터로 상황 전달
        // 예: 인물은 성경 구절에서 추론하거나 기본값 사용. 상황은 묵상 내용 기반.
        // 여기서는 간단히 묵상 내용을 상황으로 전달
        const context = encodeURIComponent(`${selectedDevotion.passage}\n${selectedDevotion.content}`);
        router.push(`/roleplay?context=${context}`);
    };

    // 선택된 요일의 묵상 찾기
    const selectedDevotion = devotions.find(d => d.dayOfWeek === selectedDay);

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <PageHeader
                title="매일 묵상"
                subtitle="말씀을 읽고 AI 선생님과 이야기를 나누어보세요"
            />

            {/* 개발용 데이터 초기화 버튼 */}
            {devotions.length === 0 && !isLoading && (
                <Box sx={{ mb: 4, textAlign: 'center' }}>
                    <Button variant="outlined" onClick={handleSeedData}>
                        샘플 데이터 복구
                    </Button>
                </Box>
            )}

            {/* 요일 선택 탭 */}
            <Paper elevation={1} sx={{ p: 2, mb: 4 }}>
                <ToggleButtonGroup
                    value={selectedDay}
                    exclusive
                    onChange={(_, newDay) => { if (newDay) setSelectedDay(newDay); }}
                    fullWidth
                    color="primary"
                >
                    {DAYS_OF_WEEK.map((day) => (
                        <ToggleButton key={day} value={day} sx={{ fontWeight: 600 }}>
                            {day}
                        </ToggleButton>
                    ))}
                </ToggleButtonGroup>
            </Paper>

            {/* 묵상 내용 */}
            {isLoading ? (
                <LoadingSpinner message="묵상을 불러오는 중..." />
            ) : selectedDevotion ? (
                <Box>
                    <DevotionCard devotion={selectedDevotion} />

                    {/* AI 묵상 질문 섹션 */}
                    <Box sx={{ mt: 4, animation: 'fadeIn 0.5s' }}>
                        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <AutoAwesome color="warning" />
                            오늘의 질문
                        </Typography>

                        <Card variant="outlined" sx={{ mb: 3, bgcolor: '#FFF8E1' }}>
                            <CardContent>
                                <Typography variant="body1" fontWeight={600} color="text.primary">
                                    {selectedDevotion.question || '오늘 말씀을 읽고 느낀 점을 적어보세요.'}
                                </Typography>
                            </CardContent>
                        </Card>

                        <TextField
                            fullWidth
                            multiline
                            rows={4}
                            placeholder="여기에 내 생각을 적어보세요..."
                            value={answer}
                            onChange={(e) => setAnswer(e.target.value)}
                            disabled={isAiLoading || !!aiResult}
                            sx={{ mb: 2, bgcolor: 'white' }}
                        />

                        {!aiResult && (
                            <Button
                                variant="contained"
                                size="large"
                                endIcon={isAiLoading ? <CircularProgress size={20} color="inherit" /> : <Send />}
                                onClick={handleGetFeedback}
                                disabled={!answer.trim() || isAiLoading}
                                fullWidth
                                sx={{ py: 1.5 }}
                            >
                                {isAiLoading ? 'AI 선생님이 생각하는 중...' : 'AI 선생님께 보내기'}
                            </Button>
                        )}
                    </Box>

                    {/* AI 피드백 결과 */}
                    {aiResult && (
                        <Box sx={{ mt: 4, animation: 'slideUp 0.5s' }}>
                            <AIMeditationCard
                                response={aiResult.response}
                                scripture={aiResult.scripture}
                                date={selectedDevotion.date}
                            />

                            {/* 역할극 유도 버튼 */}
                            <Button
                                variant="contained"
                                color="secondary"
                                size="large"
                                startIcon={<TheaterComedy />}
                                onClick={handleGoToRolePlay}
                                fullWidth
                                sx={{ mt: 3, py: 2, borderRadius: 2, fontSize: '1.1rem', fontWeight: 700 }}
                            >
                                이 말씀으로 역할극 해보기 🎭
                            </Button>
                        </Box>
                    )}
                </Box>
            ) : (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography color="text.secondary">준비된 묵상이 없습니다.</Typography>
                </Box>
            )}

            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
            >
                <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>

            <style jsx global>{`
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </Container>
    );
}
