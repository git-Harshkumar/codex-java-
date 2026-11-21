# Mobile Screen Mapping: Web Views to React Native Android

## 1. Overview
This document defines the complete architectural mapping from the existing single-page React web views to native Android screens using **React Navigation** (Bottom Tabs + Native Stack).

---

## 2. Navigation Architecture

```
RootNavigator (Stack)
├── [Auth] ── AuthScreen (Login / Register / Google Sign-In)
└── [Main] ── MainBottomTabNavigator
      ├── Tab 1: DashboardScreen (Home, Pomodoro, Quests, Stats, Search)
      ├── Tab 2: AITutorScreen (Interactive Chat, Preserved History, Action Pills)
      ├── Tab 3: TopicsScreen (Structured Explanations, Levels, Multi-Perspectives)
      ├── Tab 4: CodeScreen (Language Auto-Detect, Chunks, Bug Finder, Hints)
      ├── Tab 5: VisualizeScreen (Interactive SVG Diagrams, Step Walkthrough, Q&A)
      ├── Tab 6: QuizzesScreen (Quiz Generator, Interactive Cards, Score Logging)
      ├── Tab 7: NotesScreen (Notes Grid, Diagram Note Modal, Search, Editor)
      └── Tab 8: ProgressScreen (Stats Overview, Mastery Bars, AI Recommendation)
      └── (Header / Profile Action): ProfileSettingsScreen (API Key, Preferences, Sign-Out)
```

---

## 3. Screen-by-Screen Detailed Mapping

### 3.1 AuthScreen
- **Existing Web Component:** `AuthView.jsx`
- **React Native Screen:** `src/screens/auth/AuthScreen.tsx`
- **Features & Mobile Interaction:**
  - Segmented pill toggle: `[ LOGIN ]` | `[ SIGN UP ]`.
  - Floating neo-brutalist text inputs (`TextInput`) with clear focus states and validation indicators.
  - Google Sign-In button with native feedback.
  - Neo-brutalist alert callout for server error messages (`#FFCDD2`).
  - Seamless keyboard avoidance (`KeyboardAvoidingView`).

### 3.2 DashboardScreen
- **Existing Web Component:** `DashboardView.jsx`
- **React Native Screen:** `src/screens/dashboard/DashboardScreen.tsx`
- **Features & Mobile Interaction:**
  - Header greeting displaying student name, avatar pill, and Settings shortcut.
  - Mood selector carousel (Deep Focus, Grinding DSA, Quick Review, Exam Cram).
  - Search Bar with quick target selector (`AI Tutor`, `Topics`, `Quizzes`, `Code`) immediately routing to corresponding tabs with pre-filled inputs.
  - Live 2x2 grid of Neo-brutalist Metric Cards (Topics, Streak, Quiz Average, Questions).
  - Daily Streak Check-in & Quests checklist with instant toggle.
  - Native Pomodoro Focus Timer with circular progress indicator, start/pause/reset controls, and preset duration pills.
  - Study Tips cycler carousel with swipe/tap to next tip.
  - Quick prompt badges for one-tap deep dives.

### 3.3 AITutorScreen
- **Existing Web Component:** `AITutorView.jsx`
- **React Native Screen:** `src/screens/ai/AITutorScreen.tsx`
- **Features & Mobile Interaction:**
  - FlatList chat stream optimized for mobile memory.
  - Message bubbles styled with thick borders and drop shadows (`#C9B8F5` for AI, `#8FD6B0` for student).
  - Code block renderer with language banner and native Clipboard copy button.
  - Quick Action Pills pinned above the input (`[ SIMPLIFY ]`, `[ CODE EXAMPLE ]`, `[ QUIZ ME ]`).
  - Native bottom keyboard-avoiding input bar with send button.

### 3.4 TopicsScreen
- **Existing Web Component:** `TopicExplainerView.jsx`
- **React Native Screen:** `src/screens/topics/TopicsScreen.tsx`
- **Features & Mobile Interaction:**
  - Topic input with learning level chips (`Beginner`, `Intermediate`, `Advanced`).
  - Structured accordion / section cards with distinct Neo-brutalist color codes (`📌`, `💡`, `🔑`, `📦`, `💻`, `⚡`, `⚠️`).
  - Code snippets with monospace formatting and one-tap copy.
  - Perspective toggle buttons (`Explain Like I'm 5`, `Sports Analogy`, `ASCII Diagram`).

### 3.5 CodeScreen
- **Existing Web Component:** `CodeExplainerView.jsx`
- **React Native Screen:** `src/screens/code/CodeScreen.tsx`
- **Features & Mobile Interaction:**
  - Multi-line code editor with monospace typography.
  - Language picker chip row with auto-detection banner (`Detected: Java`).
  - Mode selector tabs: `Explain Code`, `Find Bugs`, `Optimize`, `Generate Tests`, `Hint Mode`.
  - Chunk-by-chunk breakdown cards with variable tracing and Big-O badges.

### 3.6 VisualizeScreen
- **Existing Web Component:** `VisualizerView.jsx`
- **React Native Screen:** `src/screens/visualize/VisualizeScreen.tsx`
- **Features & Mobile Interaction:**
  - Topic search input (`Generate Diagram`).
  - Native SVG canvas (`react-native-svg`) with pinch-to-zoom and pan gestures.
  - Node highlight animations.
  - Walkthrough bottom sheet with Next / Prev step navigation.
  - "Save to Notes" action saving the diagram payload into `/api/notes`.

### 3.7 QuizzesScreen
- **Existing Web Component:** `QuizView.jsx`
- **React Native Screen:** `src/screens/quiz/QuizScreen.tsx`
- **Features & Mobile Interaction:**
  - Topic, difficulty, and question count selectors.
  - Question card with selectable multiple-choice options (`Pressable`).
  - Immediate visual feedback on answer submission (Mint `#8FD6B0` for correct, Red `#FFCDD2` for wrong).
  - Explanation card with detailed rationale.
  - Final results summary card with score percentage and automatic progress recording to `/api/progress/record`.

### 3.8 NotesScreen
- **Existing Web Component:** `NotesView.jsx`
- **React Native Screen:** `src/screens/notes/NotesScreen.tsx`
- **Features & Mobile Interaction:**
  - Search bar filtering notes dynamically by keyword.
  - Tag filter pills.
  - Staggered Neo-brutalist card grid with pastel backgrounds (`#C9B8F5`, `#F5A868`, `#F5D876`, `#8FD6B0`).
  - Full-screen Note Editor modal for creating or updating notes (`PUT /api/notes/{id}`).
  - Specialized Diagram viewer for notes containing visualizer graph payloads.
  - Pull-to-refresh to sync notes from the server.

### 3.9 ProgressScreen
- **Existing Web Component:** `ProgressView.jsx`
- **React Native Screen:** `src/screens/progress/ProgressScreen.tsx`
- **Features & Mobile Interaction:**
  - Stats overview cards with bold typography.
  - Topic mastery progress bars divided into "Strong Topics (>= 70%)" and "Needs Practice (< 70%)".
  - AI Recommended Topic card with direct action button to generate a practice quiz or open explanation.
  - Pull-to-refresh to reload stats from `/api/progress/stats`.

### 3.10 ProfileSettingsScreen
- **Existing Web Component:** `ProfileSettingsView.jsx`
- **React Native Screen:** `src/screens/profile/ProfileSettingsScreen.tsx`
- **Features & Mobile Interaction:**
  - User details card (Name, Email, Role).
  - API Key input to update the backend Gemini key directly (`/api/ai/key`).
  - App settings: Default difficulty, theme confirmation, host configuration (`10.0.2.2:8080`).
  - Logout confirmation modal clearing stored tokens and returning to AuthScreen.

