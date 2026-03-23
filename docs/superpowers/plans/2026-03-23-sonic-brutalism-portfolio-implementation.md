# Sonic Brutalism Portfolio Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the existing portfolio into a "Sonic Brutalism" themed "Technical Lab" for a Game Sound Designer.

**Architecture:** Component-driven React architecture using CSS Modules for scoped styling. Audio logic will use basic HTML5 Audio elements with state-managed synchronization for the A/B (Dry/Processed) toggle.

**Tech Stack:** React, TypeScript, CSS Modules, Lucide-React, Framer Motion.

---

## Chunk 1: Global Theme & Base Styling

### Task 1: Update Global CSS Variables

**Files:**
- Modify: `src/index.css`

- [ ] **Step 1: Update `:root` variables to Sonic Brutalism palette**
```css
:root {
  --bg-primary: #050505;
  --bg-card: #111111;
  --accent-primary: #39FF14;
  --accent-secondary: #64748b;
  --text-main: #ffffff;
  --text-dim: #888888;
  --border-color: #222222;
  --font-mono: 'JetBrains Mono', monospace;
  --font-sans: 'Inter', sans-serif;
}
```
- [ ] **Step 2: Add global font imports (if not present)**
- [ ] **Step 3: Update body background and base font**
- [ ] **Step 4: Commit**
```bash
git add src/index.css
git commit -m "style: update global theme variables for sonic brutalism"
```

### Task 2: Restyle Header

**Files:**
- Modify: `src/components/Header/Header.module.css`

- [ ] **Step 1: Apply sharp borders and high-contrast colors**
- [ ] **Step 2: Update typography to uppercase monospaced for nav links**
- [ ] **Step 3: Commit**
```bash
git add src/components/Header/Header.module.css
git commit -m "style: restyle header for sonic brutalism"
```

---

## Chunk 2: Hero Section & Soundboard

### Task 3: Implement Hero Soundboard Grid

**Files:**
- Modify: `src/components/Hero/Hero.tsx`
- Modify: `src/components/Hero/Hero.module.css`

- [ ] **Step 1: Add soundboard button data (4-6 sounds)**
- [ ] **Step 2: Create Soundboard grid component inside Hero**
- [ ] **Step 3: Style buttons with brutalist borders and oscilloscope green accents**
- [ ] **Step 4: Add hover/click SFX logic (placeholders first)**
- [ ] **Step 5: Commit**
```bash
git add src/components/Hero/Hero.tsx src/components/Hero/Hero.module.css
git commit -m "feat: add interactive soundboard to hero section"
```

---

## Chunk 3: Project Transformation Reel (A/B Toggle)

### Task 4: Create AudioToggle Component

**Files:**
- Create: `src/components/ProjectCard/AudioToggle.tsx`
- Create: `src/components/ProjectCard/AudioToggle.module.css`

- [ ] **Step 1: Implement a functional toggle switch (Dry/Processed)**
- [ ] **Step 2: Style as a physical hardware switch**
- [ ] **Step 3: Commit**
```bash
git add src/components/ProjectCard/AudioToggle.*
git commit -m "feat: create reusable dry/processed audio toggle component"
```

### Task 5: Upgrade ProjectCard with Audio Logic

**Files:**
- Modify: `src/components/ProjectCard/ProjectCard.tsx`
- Modify: `src/components/ProjectCard/ProjectCard.module.css`

- [ ] **Step 1: Implement dual audio source logic with state-managed sync**
- [ ] **Step 2: Add visualizer placeholders (static CSS waveforms for now)**
- [ ] **Step 3: Integrate AudioToggle into the card layout**
- [ ] **Step 4: Commit**
```bash
git add src/components/ProjectCard/ProjectCard.*
git commit -m "feat: upgrade project cards with dry/processed audio transformation"
```

---

## Chunk 4: Skills & Footer Polish

### Task 6: Restyle Skills Section

**Files:**
- Modify: `src/components/Skills/Skills.module.css`

- [ ] **Step 1: Update progress bars to "Buffer Loading" style**
- [ ] **Step 2: Apply brutalist card styling (sharp borders, no shadows)**
- [ ] **Step 3: Commit**
```bash
git add src/components/Skills/Skills.module.css
git commit -m "style: update skills section to match sonic brutalism"
```

### Task 7: Restyle Footer

**Files:**
- Modify: `src/components/Footer/Footer.module.css`

- [ ] **Step 1: Apply minimalist, industrial styling**
- [ ] **Step 2: Commit**
```bash
git add src/components/Footer/Footer.module.css
git commit -m "style: finalize footer restyling"
```
