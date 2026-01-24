/**
 * NowKids Online - Type Definitions
 * 소년부 시스템의 전역 TypeScript 타입 정의
 */

// ============================================
// 월간 교육계획 (Monthly Plan)
// ============================================

export interface MonthlyPlan {
  id: string;
  yearMonth: string; // YYYY-MM 형식
  week: number; // 주차 (1-5)
  theme: string; // 주제
  scripture: string; // 성경구절
  activities: string; // 활동내용
  createdAt?: Date;
  updatedAt?: Date;
}

export interface MonthlyPlanQueryParams {
  year: number;
  month: number; // 1-12
}

// ============================================
// 주간 알림장 (Weekly Notice)
// ============================================

export interface WeeklyNotice {
  id: string;
  date: string; // YYYY-MM-DD 형식
  title: string; // 제목
  content: string; // 내용
  materials?: string; // 준비물 (선택)
  createdAt?: Date;
  updatedAt?: Date;
}

export interface WeeklyNoticeQueryParams {
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
}

// ============================================
// 매일 묵상 (Daily Devotion)
// ============================================

export type DayOfWeek = '월' | '화' | '수' | '목' | '금' | '토';

export interface DailyDevotion {
  id: string;
  date: string; // YYYY-MM-DD 형식
  dayOfWeek: DayOfWeek; // 요일
  passage: string; // 본문 (성경 구절)
  content: string; // 묵상 내용
  question?: string; // 묵상 질문 (AI 피드백용)
  prayer: string; // 기도 제목
  createdAt?: Date;
  updatedAt?: Date;
}

export interface DailyDevotionQueryParams {
  date?: string; // YYYY-MM-DD (특정 날짜)
  startDate?: string; // YYYY-MM-DD (기간 조회 시작)
  endDate?: string; // YYYY-MM-DD (기간 조회 종료)
}

// ============================================
// API 응답 타입
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

// ============================================
// UI 관련 타입
// ============================================

export interface NavigationItem {
  label: string;
  path: string;
  icon?: string;
}

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backButton?: boolean;
}

// ============================================
// 유틸리티 타입
// ============================================

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface ErrorState {
  hasError: boolean;
  message?: string;
}

// ============================================
// 신규 추가 타입 (Phase 1 & 2)
// ============================================

export interface Student {
  id: string;
  name: string;
  grade: number;           // 4, 5, 6
  class: string;           // '믿음', '소망', '사랑'
  totalTokens: number;
  isActive: boolean;
  createdAt: Date;
}

export interface AIMeditationLog {
  id: string;
  studentId: string;
  prompt: string;
  aiResponse: string;
  scripture?: string;
  tokensEarned: number;
  createdAt: Date;
}

export interface RolePlayScript {
  id: string;
  studentId?: string;
  character: string;
  situation: string;
  script: string;
  likes: number;
  createdAt: Date;
}

export interface TokenTransaction {
  id: string;
  studentId: string;
  amount: number;
  type: 'earn' | 'spend';
  reason: string;
  createdAt: Date;
}
