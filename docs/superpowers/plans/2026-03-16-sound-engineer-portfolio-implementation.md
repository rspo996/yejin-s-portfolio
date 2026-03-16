# 사운드 엔지니어 포트폴리오 웹사이트 구현 계획

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 전문적이고 몰입감 있는 다크 모드 기반의 게임 사운드 디자이너 포트폴리오 웹사이트를 구축합니다.

**Architecture:** React와 TypeScript를 기반으로 하며, CSS Modules를 사용하여 정교한 스타일링을 구현합니다. 컴포넌트는 기능별로 분리하여 확장성과 유지보수성을 확보합니다.

**Tech Stack:** React, TypeScript, CSS Modules, Lucide-React (아이콘), Framer Motion (애니메이션)

---

## Chunk 1: 프로젝트 초기 설정 및 기본 레이아웃

### Task 1: Vite를 이용한 React + TypeScript 프로젝트 생성 및 초기화

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/index.css`

- [x] **Step 1: Vite 프로젝트 생성**
Run: `npm create vite@latest . -- --template react-ts`
Expected: 프로젝트 파일들이 현재 디렉토리에 생성됨

- [x] **Step 2: 기본 의존성 설치**
Run: `npm install lucide-react framer-motion`
Expected: `package.json`에 의존성 추가됨

- [ ] **Step 3: 기본 스타일 설정 (글로벌 변수 및 테마)**
Modify: `src/index.css`
```css
:root {
  --bg-dark: #121212;
  --bg-card: #1a1a1a;
  --accent-mint: #00ffcc;
  --accent-orange: #ff9900;
  --text-main: #e0e0e0;
  --text-dim: #888888;
  --border-color: #333333;
}

body {
  background-color: var(--bg-dark);
  color: var(--text-main);
  margin: 0;
  font-family: 'Pretendard', sans-serif;
}
```

- [ ] **Step 4: 커밋**
Run: `git add . && git commit -m "chore: initial project setup with vite and base styles"`

### Task 2: 네비게이션 및 기본 레이아웃 컴포넌트 구현

**Files:**
- Create: `src/components/Header/Header.tsx`
- Create: `src/components/Header/Header.module.css`
- Modify: `src/App.tsx`

- [ ] **Step 1: Header 컴포넌트 작성**
```tsx
import styles from './Header.module.css';

export const Header = () => (
  <header className={styles.header}>
    <div className={styles.logo}>[SOUND ENGINEER]</div>
    <nav className={styles.nav}>
      <a href="#projects">PROJECTS</a>
      <a href="#skills">SKILLS</a>
      <a href="#about">ABOUT</a>
      <a href="#contact">CONTACT</a>
    </nav>
  </header>
);
```

- [ ] **Step 2: Header 스타일 작성**
```css
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background: rgba(18, 18, 18, 0.8);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid var(--border-color);
}
.logo { font-weight: bold; color: var(--accent-mint); }
.nav { display: flex; gap: 2rem; }
.nav a { text-decoration: none; color: var(--text-main); font-size: 0.9rem; transition: color 0.3s; }
.nav a:hover { color: var(--accent-mint); }
```

- [ ] **Step 3: App.tsx에 Header 적용**
- [ ] **Step 4: 커밋**
Run: `git add . && git commit -m "feat: add sticky header component"`

---

## Chunk 2: 핵심 섹션 구현 (Hero & Skills)

### Task 3: 히어로 섹션 구현

**Files:**
- Create: `src/components/Hero/Hero.tsx`
- Create: `src/components/Hero/Hero.module.css`

- [ ] **Step 1: Hero 컴포넌트 작성 (한국어 포함)**
- [ ] **Step 2: Hero 스타일 작성 (그라데이션 배경)**
- [ ] **Step 3: App.tsx에 적용**
- [ ] **Step 4: 커밋**

### Task 4: 기술 스택 및 로드맵 섹션 구현

**Files:**
- Create: `src/components/Skills/Skills.tsx`
- Create: `src/components/Skills/Skills.module.css`

- [ ] **Step 1: Skills 컴포넌트 작성 (Current vs Upcoming 구분)**
- [ ] **Step 2: Lucide 아이콘을 활용한 시각적 요소 추가**
- [ ] **Step 3: App.tsx에 적용**
- [ ] **Step 4: 커밋**

---

## Chunk 3: 프로젝트 및 푸터 구현

### Task 5: 프로젝트 카드 및 그리드 구현

**Files:**
- Create: `src/components/ProjectCard/ProjectCard.tsx`
- Create: `src/components/ProjectCard/ProjectCard.module.css`
- Create: `src/components/ProjectGrid/ProjectGrid.tsx`

- [ ] **Step 1: ProjectCard 컴포넌트 작성 (비디오 플레이어 공간 포함)**
- [ ] **Step 2: ProjectGrid 컴포넌트 작성 (그리드 레이아웃)**
- [ ] **Step 3: App.tsx에 적용**
- [ ] **Step 4: 커밋**

### Task 6: 푸터 및 마무리

**Files:**
- Create: `src/components/Footer/Footer.tsx`
- Modify: `src/index.css` (반응형 최적화)

- [ ] **Step 1: Footer 컴포넌트 작성**
- [ ] **Step 2: 모바일 반응형 미디어 쿼리 추가**
- [ ] **Step 3: 최종 빌드 테스트 및 커밋**
