# 설계 문서: 사운드 엔지니어 포트폴리오 웹사이트 (게임 사운드 디자인)

**날짜:** 2026-03-16  
**상태:** 승인됨  
**대상:** 주니어 게임 사운드 디자이너 취업용 포트폴리오

## 1. 개요
게임 사운드 디자이너로서의 전문성을 강조하고, 현재의 기술력(Cubase 등)과 미래의 성장 잠재력(Wwise, Unity/Unreal)을 효과적으로 전달하는 다크 모드 기반의 포트폴리오 웹사이트입니다.

## 2. 디자인 및 테마
- **컨셉:** "Digital Audio Workstation (DAW) Studio"
- **색상 팔레트:**
    - Background: `#121212` (Deep Black/Gray)
    - Card/Section: `#1a1a1a`
    - Accent 1: `#00ffcc` (Neon Mint - 핵심 포인트 및 현재 기술)
    - Accent 2: `#ff9900` (Orange - 학습 계획 및 강조)
    - Text: `#e0e0e0` (Primary), `#888888` (Secondary)
- **폰트:** 깔끔한 산세리프 계열 (Pretendard 또는 Noto Sans KR 추천)

## 3. 핵심 컴포넌트 및 구조
### 3.1. 네비게이션
- 상단 고정 (Sticky Header)
- 로고: `[SOUND ENGINEER]` 또는 이름
- 메뉴: Projects, Skills, About, Contact

### 3.2. 히어로 섹션 (Hero)
- 중심 문구: "게임 사운드 디자이너"
- 부제: 사운드 디자인 철학 및 학습 의지를 담은 한국어 소개글
- 배경: 은은한 방사형 그라데이션 또는 사운드 웨이브 그래픽

### 3.3. 프로젝트 섹션 (Sound Reels)
- 2열 그리드 레이아웃
- 각 카드는 비디오 플레이어(YouTube/Vimeo 임베드 가능) 영역 포함
- 프로젝트명, 기술 태그(예: #Cubase #SFX), 짧은 설명 포함

### 3.4. 기술 스택 섹션 (Skills & Roadmap)
- **Current Toolkit:** 현재 능숙하게 사용하는 툴 (Cubase Pro, Logic Pro, Plugins 등)
- **Learning Path:** 학습 중이거나 계획 중인 툴 (Wwise, Unity, Unreal, C#)
- 시각적으로 체크표시(✓)와 번개 표시(⚡) 등을 활용하여 구분

### 3.5. 푸터 (Contact)
- 이메일, 링크드인, GitHub(필요 시) 등 연락처 정보

## 4. 기술 스택 (구현용)
- **Frontend:** React (TypeScript)
- **Styling:** Vanilla CSS (CSS Modules) - 세밀한 테크니컬 디자인 구현을 위함
- **Deployment:** Vercel 또는 GitHub Pages (추후 결정)

## 5. 단계별 구현 계획
1. 기본 환경 설정 (React + TS)
2. 글로벌 스타일 및 테마 변수 설정
3. 레이아웃 컴포넌트 (Header, Footer) 구현
4. 히어로 및 기술 스택 섹션 구현
5. 프로젝트 카드 및 그리드 구현
6. 반응형 디자인 최적화 및 최종 검토
