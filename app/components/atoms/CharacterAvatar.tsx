import { Avatar, Tooltip } from '@mui/material';

interface CharacterAvatarProps {
    name: string;
    size?: number;
}

// 인물별 색상 매핑
const CHARACTER_COLORS: Record<string, string> = {
    '다윗': '#1976D2', // Blue
    '모세': '#388E3C', // Green
    '에스더': '#E91E63', // Pink
    '다니엘': '#7B1FA2', // Purple
    '베드로': '#F57C00', // Orange
    '바울': '#D32F2F', // Red
};

export default function CharacterAvatar({ name, size = 40 }: CharacterAvatarProps) {
    const color = CHARACTER_COLORS[name] || '#757575'; // 기본값 Grey
    const initial = name.charAt(0);

    return (
        <Tooltip title={name}>
            <Avatar
                sx={{
                    bgcolor: color,
                    width: size,
                    height: size,
                    fontWeight: 'bold',
                    fontSize: size * 0.5,
                }}
            >
                {initial}
            </Avatar>
        </Tooltip>
    );
}
