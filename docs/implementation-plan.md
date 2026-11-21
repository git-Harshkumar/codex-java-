# Implementation Plan: StudyMate React Native Android

## 1. Project Overview & Milestones
This implementation plan outlines the sequential phases to establish, build, and verify the **StudyMate Android** mobile application using **React Native CLI**.

```
[Phase 1: Architecture & API Contracts Analysis] ✅ Complete
       │
[Phase 2: Project Setup & Dependencies] ── Establish RN CLI project structure & config
       │
[Phase 3: Design Tokens & Reusable UI Components] ── Build Neo-Brutalist design library
       │
[Phase 4: Centralized Networking & Storage] ── Axios client, interceptors, Android loopback (10.0.2.2)
       │
[Phase 5: Authentication & Session Management] ── AuthScreen, AuthContext, token persistence
       │
[Phase 6: Navigation Architecture] ── RootNavigator, BottomTabs, Native Stacks
       │
[Phase 7: Feature Screen Implementation]
       ├── DashboardScreen (Stats, Pomodoro, Quests, Tips)
       ├── AITutorScreen (Chat, Chunks, Code Copy)
       ├── TopicsScreen (Explainer, Levels, Multi-view)
       ├── CodeScreen (Editor, Chunks, Bug Finder, Hints)
       ├── VisualizeScreen (Native SVG Diagram, Steps, Q&A)
       ├── QuizScreen (Interactive Questions, Instant Feedback, Progress Log)
       ├── NotesScreen (Notes Grid, Modals, Diagram Viewer)
       ├── ProgressScreen (Mastery Bars, Analytics, Recommendation)
       └── ProfileSettingsScreen (API Key, Difficulty, Logout)
       │
[Phase 8: Android Native Integration & Testing] ── Permissions, BackHandler, Cleartext traffic, Build verification
```

---

## 2. Directory Structure (`studymate-mobile`)

```
studymate-mobile/
├── android/                         # Android Studio native project
├── ios/                             # (Platform agnostic compatibility)
├── src/
│   ├── assets/                      # Icons, logos, branding assets
│   ├── theme/                       # Colors, typography, shadows, borders
│   │   ├── colors.ts
│   │   ├── shadows.ts
│   │   └── index.ts
│   ├── types/                       # Shared TypeScript interfaces & models
│   │   ├── user.ts
│   │   ├── note.ts
│   │   ├── progress.ts
│   │   ├── quiz.ts
│   │   ├── diagram.ts
│   │   └── navigation.ts
│   ├── services/
│   │   ├── api/
│   │   │   ├── axiosInstance.ts     # Configured for 10.0.2.2:8080 with interceptors
│   │   │   ├── authService.ts       # Login, Register, Google
│   │   │   ├── aiService.ts         # Ask, Explain, Code, Quiz, Diagram, Key
│   │   │   ├── noteService.ts       # CRUD Notes & Search
│   │   │   └── progressService.ts   # Stats, Progress list, Record quiz
│   │   └── storage/
│   │       └── secureStorage.ts     # Android Keystore / Encrypted session storage
│   ├── context/
│   │   └── AuthContext.tsx          # User state, session restoration, logout
│   ├── components/
│   │   ├── common/
│   │   │   ├── NeoCard.tsx          # Signature 3px border + hard offset shadow
│   │   │   ├── NeoButton.tsx        # Pill action button with pressed state
│   │   │   ├── NeoInput.tsx         # Mobile-friendly text input
│   │   │   ├── NeoBadge.tsx         # Tag / status pills
│   │   │   └── Header.tsx           # App header bar
│   │   ├── ai/
│   │   │   ├── MessageBubble.tsx    # Chat bubbles with code block syntax & copy
│   │   │   └── ActionPill.tsx       # Quick AI prompt pills
│   │   └── diagram/
│   │       └── SvgDiagramCanvas.tsx # Native SVG interactive diagram renderer
│   ├── navigation/
│   │   ├── RootNavigator.tsx        # Switch between Auth and Main Tab stacks
│   │   ├── MainTabNavigator.tsx     # Bottom tabs with custom Neo-brutalist styling
│   │   └── types.ts                 # Navigation param lists
│   └── screens/
│       ├── auth/
│       │   └── AuthScreen.tsx
│       ├── dashboard/
│       │   └── DashboardScreen.tsx
│       ├── ai/
│       │   └── AITutorScreen.tsx
│       ├── topics/
│       │   └── TopicsScreen.tsx
│       ├── code/
│       │   └── CodeScreen.tsx
│       ├── visualize/
│       │   └── VisualizeScreen.tsx
│       ├── quiz/
│       │   └── QuizScreen.tsx
│       ├── notes/
│       │   └── NotesScreen.tsx
│       ├── progress/
│       │   └── ProgressScreen.tsx
│       └── profile/
│           └── ProfileSettingsScreen.tsx
├── package.json
├── tsconfig.json
└── App.tsx
```

---

## 3. Core Dependencies & Compatibility Matrix

| Package | Version | Purpose |
| :--- | :--- | :--- |
| `react` | `18.3.1` | Matching existing web React runtime |
| `react-native` | `^0.74.0` / stable | Core Android framework |
| `@react-navigation/native` | `^6.1.18` | Navigation router |
| `@react-navigation/native-stack` | `^6.10.1` | Native stack transitions |
| `@react-navigation/bottom-tabs` | `^6.6.1` | Bottom tab bar for features |
| `react-native-screens` | `^3.34.0` | Native view controllers for performance |
| `react-native-safe-area-context` | `^4.11.0` | Insets and notches management |
| `react-native-gesture-handler` | `^2.19.0` | Touch, pan, and pinch gesture handlers |
| `axios` | `^1.7.7` | Centralized REST HTTP client |
| `react-native-svg` | `^15.7.0` | Custom interactive diagram rendering |
| `@react-native-async-storage/async-storage` | `^1.24.0` | Token and preference storage |

---

## 4. Verification & Testing Strategy
1. **Network Connectivity Test:** Verify Android emulator communicates with `http://10.0.2.2:8080/api/progress/stats?userId=1` and receives JSON data.
2. **Authentication Flow:** Test registration, login, session persistence across app restarts, and error messaging.
3. **Feature Parity:** Test AI chat query response, topic generation, code syntax analysis, quiz evaluation and score recording to DB, note creation/search/delete, and progress graphs.
4. **Android Build Verification:** Execute Gradle assemble debug build to ensure zero compile errors and generate APK.

