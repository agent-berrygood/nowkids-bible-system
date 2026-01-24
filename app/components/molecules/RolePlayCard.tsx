import { Card, CardContent, Typography, Box, IconButton, Collapse, Button } from '@mui/material';
import { ExpandMore, Favorite, FavoriteBorder, ContentCopy } from '@mui/icons-material';
import { useState } from 'react';
import CharacterAvatar from '../atoms/CharacterAvatar';
import { RolePlayScript } from '@/app/types';

interface RolePlayCardProps {
    script: RolePlayScript;
    onLike?: (id: string) => void;
}

export default function RolePlayCard({ script, onLike }: RolePlayCardProps) {
    const [expanded, setExpanded] = useState(false);
    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(script.likes || 0);

    const handleLike = () => {
        if (!liked) {
            setLiked(true);
            setLikesCount(prev => prev + 1);
            if (onLike) onLike(script.id);
        }
    };

    return (
        <Card sx={{ mb: 2, border: '1px solid #eee', borderRadius: 2 }}>
            <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <CharacterAvatar name={script.character} size={48} />
                    <Box sx={{ ml: 2, flexGrow: 1 }}>
                        <Typography variant="subtitle1" fontWeight={700}>
                            {script.character}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            상황: {script.situation}
                        </Typography>
                    </Box>
                    <IconButton onClick={handleLike} color={liked ? 'error' : 'default'}>
                        {liked ? <Favorite /> : <FavoriteBorder />}
                    </IconButton>
                    <Typography variant="caption" sx={{ minWidth: 20 }}>
                        {likesCount}
                    </Typography>
                </Box>

                <Box
                    sx={{
                        bgcolor: '#fafafa',
                        p: 2,
                        borderRadius: 2,
                        cursor: 'pointer',
                        maxHeight: expanded ? 'none' : 100,
                        overflow: 'hidden',
                        position: 'relative'
                    }}
                    onClick={() => setExpanded(!expanded)}
                >
                    <Typography variant="body2" sx={{ whiteSpace: 'pre-line', lineHeight: 1.6 }}>
                        {script.script}
                    </Typography>
                    {!expanded && (
                        <Box sx={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: 40,
                            background: 'linear-gradient(transparent, #fafafa)',
                            display: 'flex',
                            alignItems: 'flex-end',
                            justifyContent: 'center'
                        }}>
                            <ExpandMore color="action" />
                        </Box>
                    )}
                </Box>

                {expanded && (
                    <Button
                        size="small"
                        onClick={() => setExpanded(false)}
                        sx={{ mt: 1, width: '100%' }}
                    >
                        접기
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}
