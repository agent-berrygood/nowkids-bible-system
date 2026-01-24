import { Card, CardProps } from '@mui/material';

/**
 * CustomCard Component (Atom)
 * 재사용 가능한 카드 컴포넌트
 */

interface CustomCardProps extends CardProps {
    children: React.ReactNode;
    href?: string;
    component?: React.ElementType;
}

export default function CustomCard({
    children,
    elevation = 1,
    ...props
}: CustomCardProps) {
    return (
        <Card elevation={elevation} {...props}>
            {children}
        </Card>
    );
}
