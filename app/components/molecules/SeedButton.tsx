'use client';

import { Box, Alert, Button } from '@mui/material';

interface SeedButtonProps {
    isVisible: boolean;
    onSeed: () => void;
}

export default function SeedButton({ isVisible, onSeed }: SeedButtonProps) {
    if (!isVisible) return null;

    return (
        <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Alert severity="info" sx={{ mb: 2 }}>
                등록된 묵상이 없습니다. 샘플 데이터를 추가하시겠습니까?
            </Alert>
            <Button variant="contained" onClick={onSeed}>
                샘플 데이터 추가하기 (Seed)
            </Button>
        </Box>
    );
}
