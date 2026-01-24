# NowKids Online (AI 신앙 플랫폼)

AI 기반의 어린이 신앙 교육 플랫폼입니다. 아이들의 고민을 듣고 성경적으로 위로해주는 'AI 묵상'과 성경 인물이 되어 대본을 만드는 '말씀 역할극' 기능을 제공합니다.

## 🚀 주요 기능

### 1. AI 묵상 (AI Meditation)
- 아이들의 고민이나 기도 제목을 입력하면 AI 선생님이 따뜻한 위로와 성경 말씀을 전해줍니다.
- 묵상을 완료하면 토큰 보상을 받습니다.
- **[기술]**: Gemini 2.0 Flash 모델을 사용하여 빠르고 정확한 응답을 생성합니다.

### 2. 말씀 역할극 (Bible Role Play)
- 다윗, 모세 등 성경 인물을 선택하고 상황을 설정하면 AI가 짧은 연극 대본을 만들어줍니다.
- 친구들과 함께 역할극을 해볼 수 있습니다.
- 대본을 저장하면 '나의 대본함'에서 다시 볼 수 있습니다.

### 3. 마이 페이지 & 토큰 시스템
- 획득한 토큰 현황을 한눈에 볼 수 있습니다.
- 나의 묵상 기록과 만든 대본을 확인합니다.
- 학년/반/이름으로 간편하게 로그인합니다.

## 🛠 설치 및 실행 방법

### 1. 프로젝트 클론 및 의존성 설치
```bash
git clone [repository-url]
cd nowkids-online
npm install
```

### 2. 환경 변수 설정
`.env.local` 파일을 생성하고 다음 내용을 입력하세요.

```bash
# Firebase 설정 (Firebase Console에서 확인)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Gemini API 설정 (https://ai.google.dev/ 에서 발급)
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
```

### 3. 개발 서버 실행
```bash
npm run dev
```
브라우저에서 `http://localhost:3000`으로 접속하세요.

## 📁 프로젝트 구조

```
app/
├── ai-meditation/    # AI 묵상 페이지
├── roleplay/         # 말씀 역할극 페이지
├── mypage/           # 마이 페이지
├── login/            # 로그인 페이지
├── lib/
│   ├── services/     # Firebase & AI 서비스 (student, meditation, roleplay, gemini)
│   └── firebase.ts   # Firebase 초기화
├── components/
│   ├── atoms/        # 작은 UI 단위 (TokenBadge, CharacterAvatar)
│   ├── molecules/    # 중간 UI 단위 (Cards, NavigationBar)
│   └── organisms/    # 큰 UI 단위 (RolePlayGenerator, TokenDashboard)
└── types/            # TypeScript 타입 정의
```

## 🔒 보안 및 주의사항
- Firebase Security Rules를 설정하여 데이터 접근 권한을 관리하세요.
- Gemini API 키가 노출되지 않도록 주의하세요. (프로덕션 환경에서는 서버 사이드 호출 권장)

---
Developed by **Antigravity** (Google Deepmind)
