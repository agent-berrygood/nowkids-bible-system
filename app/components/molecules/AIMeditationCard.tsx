import { Card, CardContent, Typography, Box, Button, Paper, Divider } from '@mui/material';
import { AutoAwesome, ContentCopy, BookmarkBorder } from '@mui/icons-material';

interface AIMeditationCardProps {
    response: string;
    scripture?: string;
    date?: string;
    onSave?: () => void;
    isSaved?: boolean;
}

export default function AIMeditationCard({
    response,
    scripture,
    date,
    onSave,
    isSaved = false
}: AIMeditationCardProps) {
    return (
        <Card sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            background: 'linear-gradient(135deg, #ffffff 0%, #f8fbfd 100%)',
            border: '1px solid rgba(74, 144, 226, 0.1)',
            boxShadow: '0 4px 20px rgba(74, 144, 226, 0.08)'
        }}>
            <CardContent sx={{ flexGrow: 1, p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <AutoAwesome sx={{ color: '#4A90E2', mr: 1 }} />
                    <Typography variant="h6" color="primary" fontWeight={700}>
                        AI 묵상 처방전
                    </Typography>
                    {date && (
                        <Typography variant="body2" color="text.secondary" sx={{ ml: 'auto' }}>
                            {date}
                        </Typography>
                    )}
                </Box>

                {scripture && (
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            mb: 3,
                            bgcolor: 'rgba(74, 144, 226, 0.05)',
                            borderLeft: '4px solid #4A90E2',
                            borderRadius: '0 8px 8px 0'
                        }}
                    >
                        <Typography variant="subtitle1" fontWeight={600} color="#2c3e50" fontStyle="italic">
                            "{scripture}"
                        </Typography>
                    </Paper>
                )}

                <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#455a64', whiteSpace: 'pre-line' }}>
                    {response}
                </Typography>
            </CardContent>

            <Divider />

            <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                {onSave && (
                    <Button
                        startIcon={<BookmarkBorder />}
                        onClick={onSave}
                        disabled={isSaved}
                        color="primary"
                    >
                        {isSaved ? '저장됨' : '내 묵상 일지에 저장'}
                    </Button>
                )}
            </Box>
        </Card>
    );
}
