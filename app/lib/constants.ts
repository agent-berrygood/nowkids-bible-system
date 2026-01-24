/**
 * NowKids Online - Application Constants
 * 애플리케이션 전역 상수 정의
 */

// Google Apps Script API URL (추후 환경 변수로 변경 가능)
export const GAS_API_URL = process.env.NEXT_PUBLIC_GAS_API_URL || '';

// API Endpoints
export const API_ENDPOINTS = {
    MONTHLY_PLAN: '/monthly-plan',
    WEEKLY_NOTICE: '/weekly-notice',
    DAILY_DEVOTION: '/daily-devotion',
} as const;

// Navigation Items
export const NAVIGATION_ITEMS = [
    {
        label: '홈',
        path: '/',
        icon: 'home',
    },
    {
        label: '월간 교육계획',
        path: '/monthly-plan',
        icon: 'calendar_month',
    },
    {
        label: '주간 알림장',
        path: '/weekly-notice',
        icon: 'notifications',
    },
    {
        label: '매일 묵상',
        path: '/daily-devotion',
        icon: 'menu_book',
    },
    {
        label: 'AI 묵상',
        path: '/ai-meditation',
        icon: 'auto_awesome',
    },
    {
        label: '말씀 역할극',
        path: '/roleplay',
        icon: 'theater_comedy',
    },
    {
        label: '마이 페이지',
        path: '/mypage',
        icon: 'account_circle',
    },
] as const;

// Date Formats
export const DATE_FORMATS = {
    FULL: 'YYYY-MM-DD',
    YEAR_MONTH: 'YYYY-MM',
    DISPLAY: 'YYYY년 MM월 DD일',
    MONTH_DAY: 'MM월 DD일',
} as const;

// Day of Week
export const DAYS_OF_WEEK = ['월', '화', '수', '목', '금', '토'] as const;

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 50;

// Error Messages
export const ERROR_MESSAGES = {
    NETWORK_ERROR: '네트워크 오류가 발생했습니다. 다시 시도해주세요.',
    NOT_FOUND: '데이터를 찾을 수 없습니다.',
    SERVER_ERROR: '서버 오류가 발생했습니다.',
    INVALID_REQUEST: '잘못된 요청입니다.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
    DATA_LOADED: '데이터를 불러왔습니다.',
    DATA_SAVED: '저장되었습니다.',
} as const;
