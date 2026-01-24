import { Paper, Typography, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { DayOfWeek } from '../../types';
import { DAYS_OF_WEEK } from '../../lib/constants';

interface DevotionTabsProps {
    selectedDay: DayOfWeek;
    onDayChange: (day: DayOfWeek) => void;
}

export default function DevotionTabs({ selectedDay, onDayChange }: DevotionTabsProps) {
    return (
        <Paper elevation={1} sx={{ p: 2, mb: 4 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
                요일 선택
            </Typography>
            <ToggleButtonGroup
                value={selectedDay}
                exclusive
                onChange={(_, newDay) => {
                    if (newDay !== null) onDayChange(newDay);
                }}
                fullWidth
                sx={{ mt: 1 }}
            >
                {DAYS_OF_WEEK.map((day) => (
                    <ToggleButton
                        key={day}
                        value={day}
                        sx={{
                            fontWeight: 600,
                            '&.Mui-selected': {
                                backgroundColor: 'primary.main',
                                color: 'white',
                                '&:hover': {
                                    backgroundColor: 'primary.dark',
                                },
                            },
                        }}
                    >
                        {day}
                    </ToggleButton>
                ))}
            </ToggleButtonGroup>
        </Paper>
    );
}
