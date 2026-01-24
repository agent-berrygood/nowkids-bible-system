'use client';

import { useState, useEffect } from 'react';
import { Container, Box, Typography, TextField, Button, Alert, Snackbar } from '@mui/material';
import { AutoAwesome, Send } from '@mui/icons-material';
import PageHeader from '../components/molecules/PageHeader';
import AIMeditationCard from '../components/molecules/AIMeditationCard';
import LoadingSpinner from '../components/atoms/LoadingSpinner';
import TokenBadge from '../components/atoms/TokenBadge';
import { StudentService } from '../lib/services/student';
import { MeditationService } from '../lib/services/meditation';
import { useRouter } from 'next/navigation';
import { GeminiService } from '../lib/services/gemini';

const MOCK_RESPONSE = {
    response: "사랑하는 친구야, 친구와 싸워서 마음이 많이 아팠겠구나. 예수님도 우리 친구의 마음을 다 아신단다. 먼저 친구에게 다가가서 '미안해'라고 말해보는 건 어떨까? 용기 내어 사과하면 다시 좋은 친구가 될 수 있을 거야. 예수님이 우리 친구에게 용기를 주실 거야.",
    scripture: "서로 친절하게 하며 불쌍히 여기며 서로 용서하기를 하나님이 그리스도 안에서 너희를 용서하심과 같이 하라 (에베소서 4:32)"
};

export default function AIMeditationPage() {
    const router = useRouter();
    const [studentId, setStudentId] = useState<string | null>(null);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<{ response: string; scripture?: string } | null>(null);
    const [hasSaved, setHasSaved] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '' });
    const [currentTokens, setCurrentTokens] = useState(0);

    // 로그인 확인
    useEffect(() => {
        const storedId = localStorage.getItem('studentId');
        if (!storedId) {
            alert('로그인이 필요한 서비스입니다.');
            router.push('/login');
            return;
        }
        setStudentId(storedId);

        // 토큰 정보 가져오기
        StudentService.getStudent(storedId).then(student => {
            if (student) setCurrentTokens(student.totalTokens);
        });
    }, [router]);

    const handleGenerate = async () => {
        if (!prompt.trim()) return;

        setIsLoading(true);
        try {
            // 실제 Gemini API 호출
            const data = await GeminiService.generateMeditation(prompt);
            setResult(data);
        } catch (error) {
            console.error(error);
            // API 키가 없거나 에러 발생 시 Fallback (Mock 데이터)
            setSnackbar({ open: true, message: 'AI 연동 전이라 테스트 데이터로 보여드릴게요! 😉' });

            // 개발용: API 키 없을 때 Mock 데이터 사용 (테스트용)
            setTimeout(() => {
                setResult(MOCK_RESPONSE);
                setIsLoading(false);
            }, 1000);
        } finally {
            // setIsLoading(false); // 위에서 개별 처리하므로 여기선 제거하거나 조건부 처리
        }
    };

    const handleSave = async () => {
        if (!studentId || !result || hasSaved) return;

        try {
            // 1. 이미 오늘 묵상했는지 확인 (선택 사항, 여기선 생략하고 중복 저장 허용하되 토큰만 제한할 수도 있음)
            // const hasMeditated = await MeditationService.getTodayMeditation(studentId);

            // 2. 로그 저장
            await MeditationService.saveMeditationLog({
                studentId,
                prompt,
                aiResponse: result.response,
                scripture: result.scripture,
                tokensEarned: 10
            });

            // 3. 토큰 지급
            await StudentService.updateTokens(studentId, 10, 'AI 묵상 완료');

            setHasSaved(true);
            setCurrentTokens(prev => prev + 10);
            setSnackbar({ open: true, message: '묵상이 저장되고 10 토큰을 받았어요! 🎉' });

            // 네비게이션바 토큰 업데이트 이벤트 발생
            window.dispatchEvent(new Event('tokenUpdated'));

        } catch (error) {
            console.error(error);
            setSnackbar({ open: true, message: '저장 중 오류가 발생했습니다.' });
        }
    };

    if (!studentId) return <LoadingSpinner />;

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <PageHeader
                    title="AI 묵상"
                    subtitle="고민이나 기도 제목을 나누고 AI 선생님의 조언을 들어보세요"
                />
                <TokenBadge amount={currentTokens} size="medium" />
            </Box>

            <Box sx={{ mb: 6 }}>
                <Typography variant="h6" gutterBottom fontWeight={600}>
                    오늘의 마음 나누기
                </Typography>
                <TextField
                    fullWidth
                    multiline
                    rows={4}
                    placeholder="예: 오늘 학교에서 친구와 싸워서 마음이 힘들어요. 어떻게 해야 할까요?"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    sx={{ mb: 2, bgcolor: 'white' }}
                />
                <Button
                    variant="contained"
                    size="large"
                    endIcon={<AutoAwesome />}
                    onClick={handleGenerate}
                    disabled={isLoading || !prompt.trim() || !!result}
                    sx={{ px: 4, py: 1.5, borderRadius: 2 }}
                >
                    {isLoading ? '생성 중...' : '묵상 시작하기'}
                </Button>
            </Box>

            {isLoading && (
                <LoadingSpinner message="AI 선생님이 기도하며 답변을 준비하고 있어요..." />
            )}

            {result && !isLoading && (
                <Box sx={{ animation: 'fadeIn 0.5s ease-in' }}>
                    <AIMeditationCard
                        response={result.response}
                        scripture={result.scripture}
                        date={new Date().toLocaleDateString()}
                        onSave={handleSave}
                        isSaved={hasSaved}
                    />
                </Box>
            )}

            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                message={snackbar.message}
            />

            <style jsx global>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </Container>
    );
}
