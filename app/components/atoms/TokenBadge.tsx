import { Chip } from '@mui/material';
import { AutoAwesome } from '@mui/icons-material';

interface TokenBadgeProps {
    amount: number;
    size?: 'small' | 'medium';
}

export default function TokenBadge({ amount, size = 'medium' }: TokenBadgeProps) {
    return (
        <Chip
            icon={<AutoAwesome sx={{ color: '#FFD700 !important' }} />}
            label={`${amount} 토큰`}
            size={size}
            sx={{
                backgroundColor: 'rgba(255, 215, 0, 0.1)',
                color: '#B7950B',
                fontWeight: 'bold',
                border: '1px solid rgba(255, 215, 0, 0.3)',
                '& .MuiChip-icon': {
                    marginLeft: '8px',
                },
            }}
        />
    );
}
