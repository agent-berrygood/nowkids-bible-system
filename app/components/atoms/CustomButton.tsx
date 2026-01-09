import { Button, ButtonProps } from '@mui/material';

/**
 * CustomButton Component (Atom)
 * 재사용 가능한 버튼 컴포넌트
 */

interface CustomButtonProps extends ButtonProps {
    label: string;
}

export default function CustomButton({
    label,
    variant = 'contained',
    color = 'primary',
    ...props
}: CustomButtonProps) {
    return (
        <Button variant={variant} color={color} {...props}>
            {label}
        </Button>
    );
}
