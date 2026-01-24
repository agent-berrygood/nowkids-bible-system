'use client';

import { useState, useEffect, Suspense } from 'react';
import {
    Container,
    Box,
    Typography,
    Button,
    Alert,
    Snackbar,
    Tabs,
    Tab,
    CircularProgress
} from '@mui/material';
import PageHeader from '../components/molecules/PageHeader';
import RolePlayGenerator from '../components/organisms/RolePlayGenerator';
import RolePlayCard from '../components/molecules/RolePlayCard';
import TokenBadge from '../components/atoms/TokenBadge';
import { StudentService } from '../lib/services/student';
import { RolePlayService } from '../lib/services/roleplay';
import { useRouter, useSearchParams } from 'next/navigation';
import { RolePlayScript } from '../types';
import { GeminiService } from '../lib/services/gemini';

// Mock 데이터
const MOCK_SCRIPTS: Record<string, string> = {
    '다윗': `다윗: (자신감 있게) 하나님이 저와 함께하시니 두려울 것이 없어요!
사울왕: 하지만 넌 너무 어리다. 저 거인을 이길 수 있겠느냐?
다윗: 사자와 곰의 발톱에서도 저를 구하신 하나님께서 저 블레셋 사람의 손에서도 건져내실 것입니다.`,
    '모세': `모세: (떨리는 목소리로) 주님, 저는 말을 잘 못합니다. 보낼 만한 자를 보내소서.
하나님: 누가 사람의 입을 지었느냐? 내가 너와 함께 있어 할 말을 가르치리라.`,
    'default': `(AI가 입력된 상황에 맞는 대본을 생성합니다)\nA: 우리가 어떻게 하면 좋을까?\nB: 함께 기도해보자.`
};

function RolePlayContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const initialContext = searchParams.get('context') || undefined;

    const [studentId, setStudentId] = useState<string | null>(null);
    const [currentTokens, setCurrentTokens] = useState(0);
    const [tabValue, setTabValue] = useState(0);

    // 생성 상태
    const [isLoading, setIsLoading] = useState(false);
    const [generatedScript, setGeneratedScript] = useState<Partial<RolePlayScript> | null>(null);

    // 나의 대본 목록
    const [myScripts, setMyScripts] = useState<RolePlayScript[]>([]);

    const [snackbar, setSnackbar] = useState({ open: false, message: '' });

    useEffect(() => {
        const storedId = localStorage.getItem('studentId');
        if (!storedId) {
            alert('로그인이 필요한 서비스입니다.');
            router.push('/login');
            return;
        }
        setStudentId(storedId);

        StudentService.getStudent(storedId).then(student => {
            if (student) setCurrentTokens(student.totalTokens);
        });

        // 나의 대본 불러오기
        loadMyScripts(storedId);
    }, [router]);

    const loadMyScripts = async (id: string) => {
        const scripts = await RolePlayService.getMyScripts(id);
        setMyScripts(scripts);
    };

    const handleGenerate = async (character: string, situation: string) => {
        setIsLoading(true);

        try {
            // 실제 Gemini API 호출
            const scriptContent = await GeminiService.generateRolePlay(character, situation);
            setGeneratedScript({
                character,
                situation,
                script: scriptContent
            });
        } catch (error) {
            console.error(error);
            setSnackbar({ open: true, message: 'AI 연동 전이라 테스트 데이터로 보여드릴게요! 😉' });

            // API 키가 없을 때를 위한 Fallback (테스트용)
            const scriptContent = MOCK_SCRIPTS[character] || MOCK_SCRIPTS['default'];
            setGeneratedScript({
                character,
                situation,
                script: scriptContent
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async () => {
        if (!studentId || !generatedScript) return;

        try {
            await RolePlayService.saveRolePlayScript({
                studentId,
                character: generatedScript.character!,
                situation: generatedScript.situation!,
                script: generatedScript.script!,
                tokensEarned: 5
            });

            await StudentService.updateTokens(studentId, 5, '역할극 생성');

            setSnackbar({ open: true, message: '대본이 저장되고 5 토큰을 받았어요!' });
            setCurrentTokens(prev => prev + 5);
            setGeneratedScript(null);

            // 목록 갱신 및 탭 이동
            loadMyScripts(studentId);
            setTabValue(1);

        } catch (error) {
            console.error(error);
            setSnackbar({ open: true, message: '저장 실패' });
        }
    };

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <PageHeader
                    title="말씀 역할극"
                    subtitle="성경 인물이 되어 나만의 대본을 만들어보세요"
                />
                <TokenBadge amount={currentTokens} />
            </Box>

            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)}>
                    <Tab label="대본 만들기" />
                    <Tab label="나의 대본함" />
                </Tabs>
            </Box>

            {/* 탭 1: 생성하기 */}
            {tabValue === 0 && (
                <>
                    {!generatedScript ? (
                        <RolePlayGenerator
                            onGenerate={handleGenerate}
                            isLoading={isLoading}
                            initialContext={initialContext}
                        />
                    ) : (
                        <Box sx={{ animation: 'fadeIn 0.5s' }}>
                            <Alert severity="success" sx={{ mb: 2 }}>
                                대본이 완성되었습니다! 마음에 드시나요?
                            </Alert>
                            <RolePlayCard
                                script={generatedScript as RolePlayScript}
                            />
                            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 3 }}>
                                <Button variant="outlined" onClick={() => setGeneratedScript(null)}>
                                    다시 만들기
                                </Button>
                                <Button variant="contained" onClick={handleSave} size="large">
                                    저장하고 5 토큰 받기
                                </Button>
                            </Box>
                        </Box>
                    )}
                </>
            )}

            {/* 탭 2: 나의 대본함 */}
            {tabValue === 1 && (
                <Box>
                    {myScripts.length === 0 ? (
                        <Typography color="text.secondary" textAlign="center" py={4}>
                            아직 만든 대본이 없어요. 멋진 대본을 만들어보세요!
                        </Typography>
                    ) : (
                        myScripts.map(script => (
                            <RolePlayCard key={script.id} script={script} />
                        ))
                    )}
                </Box>
            )}

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                message={snackbar.message}
            />
        </Container>
    );
}

export default function RolePlayPage() {
    return (
        <Suspense fallback={
            <Container maxWidth="md" sx={{ py: 4, textAlign: 'center' }}>
                <CircularProgress />
            </Container>
        }>
            <RolePlayContent />
        </Suspense>
    );
}
