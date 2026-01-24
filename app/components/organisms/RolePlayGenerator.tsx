import { useState } from 'react';
import {
    Box,
    Stepper,
    Step,
    StepLabel,
    Button,
    Typography,
    Grid,
    Card,
    CardActionArea,
    TextField,
    CircularProgress
} from '@mui/material';
import CharacterAvatar from '../atoms/CharacterAvatar';

const STEPS = ['인물 선택', '상황 설정', '대본 생성'];

const CHARACTERS = ['다윗', '모세', '에스더', '다니엘', '베드로', '바울'];

interface RolePlayGeneratorProps {
    onGenerate: (character: string, situation: string) => Promise<void>;
    isLoading: boolean;
}

export default function RolePlayGenerator({ onGenerate, isLoading }: RolePlayGeneratorProps) {
    const [activeStep, setActiveStep] = useState(0);
    const [selectedChar, setSelectedChar] = useState('');
    const [situation, setSituation] = useState('');

    const handleNext = async () => {
        if (activeStep === 1) {
            await onGenerate(selectedChar, situation);
        }
        setActiveStep((prev) => prev + 1);
    };

    const handleBack = () => {
        setActiveStep((prev) => prev - 1);
    };

    const isStepValid = () => {
        if (activeStep === 0) return !!selectedChar;
        if (activeStep === 1) return !!situation.trim();
        return true;
    };

    return (
        <Box sx={{ width: '100%' }}>
            <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
                {STEPS.map((label) => (
                    <Step key={label}>
                        <StepLabel>{label}</StepLabel>
                    </Step>
                ))}
            </Stepper>

            {/* Step 1: 인물 선택 */}
            {activeStep === 0 && (
                <Grid container spacing={2}>
                    {CHARACTERS.map((char) => (
                        <Grid item xs={6} sm={4} key={char}>
                            <Card
                                sx={{
                                    border: selectedChar === char ? '2px solid #1976D2' : '1px solid #eee',
                                    transform: selectedChar === char ? 'scale(1.05)' : 'none',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <CardActionArea
                                    onClick={() => setSelectedChar(char)}
                                    sx={{ p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                                >
                                    <CharacterAvatar name={char} size={60} />
                                    <Typography variant="subtitle1" fontWeight={600} sx={{ mt: 1 }}>
                                        {char}
                                    </Typography>
                                </CardActionArea>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* Step 2: 상황 설정 */}
            {activeStep === 1 && (
                <Box>
                    <Typography variant="h6" gutterBottom>
                        어떤 상황인가요?
                    </Typography>
                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        placeholder="예: 골리앗과 싸우기 전 용기를 내는 상황"
                        value={situation}
                        onChange={(e) => setSituation(e.target.value)}
                        autoFocus
                    />
                </Box>
            )}

            {/* Step 3: 로딩 메시지 */}
            {activeStep === 2 && isLoading && (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 4 }}>
                    <CircularProgress size={40} sx={{ mb: 2 }} />
                    <Typography color="text.secondary">
                        AI가 대본을 쓰고 있어요...
                    </Typography>
                </Box>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4, gap: 1 }}>
                {activeStep > 0 && activeStep < 2 && (
                    <Button onClick={handleBack}>
                        이전
                    </Button>
                )}
                {activeStep < 2 && (
                    <Button
                        variant="contained"
                        onClick={handleNext}
                        disabled={!isStepValid()}
                    >
                        {activeStep === 1 ? '대본 생성하기' : '다음'}
                    </Button>
                )}
            </Box>
        </Box>
    );
}
