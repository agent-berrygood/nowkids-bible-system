'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    Container,
    Box,
    Typography,
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Paper,
    Alert,
    CircularProgress
} from '@mui/material';
import { signInAnonymously } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { StudentService } from '../lib/services/student';

/**
 * Login Page - 학생용 간단 로그인
 */
export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // 폼 상태
    const [grade, setGrade] = useState<number>(4);
    const [classData, setClassData] = useState<string>('1반');
    const [name, setName] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!name.trim()) {
            setError('이름을 입력해주세요.');
            return;
        }

        setIsLoading(true);

        try {
            // 1. Firebase Anonymous Auth 로그인
            const userCredential = await signInAnonymously(auth);
            const user = userCredential.user;
            console.log('Logged in anonymously:', user.uid);

            // 2. Firestore에 학생 정보 조회 또는 생성
            const student = await StudentService.createStudent({
                name: name.trim(),
                grade: grade,
                class: classData
            });

            // 3. 로컬 스토리지에 학생 ID 저장 (세션 유지용)
            localStorage.setItem('studentId', student.id);

            // 4. 메인 페이지로 이동
            router.push('/');

        } catch (err) {
            console.error('Login failed:', err);
            setError('로그인 중 문제가 발생했습니다. 다시 시도해주세요.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Container maxWidth="xs" sx={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: 2 }}>
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
                        환영합니다! 👋
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        학년과 반, 이름을 입력하고 시작해요
                    </Typography>
                </Box>

                <form onSubmit={handleLogin}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>

                        {/* 학년 선택 */}
                        <FormControl fullWidth>
                            <InputLabel>학년</InputLabel>
                            <Select
                                value={grade}
                                label="학년"
                                onChange={(e) => setGrade(Number(e.target.value))}
                            >
                                <MenuItem value={4}>믿음 (4학년)</MenuItem>
                                <MenuItem value={5}>소망 (5학년)</MenuItem>
                                <MenuItem value={6}>사랑 (6학년)</MenuItem>
                            </Select>
                        </FormControl>

                        {/* 반 선택 */}
                        <FormControl fullWidth>
                            <InputLabel>반</InputLabel>
                            <Select
                                value={classData}
                                label="반"
                                onChange={(e) => setClassData(e.target.value)}
                            >
                                <MenuItem value="1반">1반</MenuItem>
                                <MenuItem value="2반">2반</MenuItem>
                                <MenuItem value="3반">3반</MenuItem>
                                <MenuItem value="4반">4반</MenuItem>
                            </Select>
                        </FormControl>

                        {/* 이름 입력 */}
                        <TextField
                            label="이름"
                            variant="outlined"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="예: 김철수"
                            fullWidth
                            required
                        />

                        {error && (
                            <Alert severity="error">{error}</Alert>
                        )}

                        <Button
                            type="submit"
                            variant="contained"
                            size="large"
                            disabled={isLoading}
                            sx={{ py: 1.5, fontSize: '1.1rem', fontWeight: 600 }}
                        >
                            {isLoading ? <CircularProgress size={24} /> : '시작하기'}
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Container>
    );
}
