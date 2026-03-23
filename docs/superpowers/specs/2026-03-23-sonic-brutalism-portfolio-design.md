# Spec: Sonic Brutalism Portfolio - The Technical Lab

**Date:** 2026-03-23
**Status:** Approved (Autonomous Decision)
**Persona:** Game Sound Designer
**Aesthetic:** Sonic Brutalism / Technical Lab

## 1. Executive Summary
Transformation of the existing portfolio into a high-end, immersive "Technical Lab" environment. The site will emphasize technical sound design mastery through interactive "Dry vs. Processed" comparisons and a brutalist, industrial aesthetic.

## 2. Visual Identity & Theme
- **Color Palette:**
    - `background-primary`: `#050505` (Deep Black)
    - `accent-primary`: `#39FF14` (Oscilloscope Green)
    - `accent-secondary`: `#64748b` (Muted Slate Blue)
    - `surface-card`: `#111111`
    - `border-color`: `#222222`
- **Typography:**
    - **Technical Data:** `JetBrains Mono` (Monospaced)
    - **Headings:** `Inter` (Bold, 900 weight)
- **UI Elements:** 
    - High-contrast, sharp borders (no rounded corners).
    - Grid-based overlays and CRT scanline effects.
    - Physical-style toggle switches and "audition" buttons.

## 3. Component Specifications

### 3.1. Hero: The Soundboard
- **Logic:** A 2x3 or 3x2 grid of buttons.
- **Interaction:** Clicking/Hovering plays a short signature SFX (e.g., `ui_click.wav`, `laser_charge.wav`).
- **Visual:** A Canvas-based or Framer Motion visualizer in the background that reacts to the audio amplitude.

### 3.2. Project Gallery: Transformation Reel
- **Feature:** "Dry vs. Processed" Switch.
- **Logic:** Audio player with two sources (A: Raw recording, B: Final SFX). The toggle switches the active audio track mid-playback while maintaining time sync.
- **UI:** 
    - Two synchronized waveforms (Top: Dry, Bottom: Processed).
    - Brutalist card structure with large technical ID labels (e.g., `[PROJECT_ID: 004]`).

### 3.3. Technical Skills: Skill_Buffer
- **Structure:** Two columns (Current Toolkit vs. Learning Path).
- **Styling:** Progress bars designed to look like "Buffer Loading" or "Signal Strength" meters using the Oscilloscope Green.

### 3.4. Footer: System_Offline
- **Content:** Minimal contact info + Social icons (Lucide-React).
- **Aesthetic:** "Final Log" style text in monospaced font.

## 4. Technical Architecture
- **Framework:** React (TypeScript) + Vite.
- **Styling:** CSS Modules (Vanilla CSS).
- **Animation:** Framer Motion (for waveforms and transitions).
- **Audio:** Web Audio API or a specialized React audio library (e.g., `howler.js`) for seamless A/B switching.

## 5. Implementation Roadmap
1. **Theming:** Update CSS variables and global styles to Sonic Brutalism.
2. **Audio Engine:** Implement the A/B sync audio player logic.
3. **Hero:** Build the interactive soundboard and visualizer.
4. **Projects:** Refactor Project cards to include the toggle and dual waveforms.
5. **Skills/Footer:** Restyle existing sections to match the new industrial vibe.
