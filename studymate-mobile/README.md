# StudyMate Android Mobile Application (React Native CLI)

Welcome to the **StudyMate Android** application repository. This mobile frontend reproduces 100% of the StudyMate AI web platform features using a genuine native Android user experience powered by **React Native CLI**.

---

## 1. Architecture Highlights

```
Existing React Website ─────┐
                            │
React Native Android App ───┼── Spring Boot REST APIs (Port 8080)
                            │          │
                            │       Existing Database (MySQL)
                            │
Other Clients ──────────────┘
```

- **Zero backend modifications:** Directly connects to existing `/api/auth`, `/api/ai`, `/api/notes`, and `/api/progress` endpoints.
- **Shared Data & Logic:** Progress logged during Android quizzes immediately reflects on the web dashboard and vice-versa.
- **Neo-Brutalist Mobile Design System:** Faithful reproduction of brand colors (`#FAF6EC` cream background, `#C9B8F5` lavender, `#F5A868` orange, `#F5D876` butter, `#8FD6B0` mint, 2.5px solid `#1A1A1A` borders and crisp drop shadows).
- **Android Networking:** Uses the fixed backend URL `http://127.0.0.1:8080`, defined in the centralized Axios client. There is no in-app URL setting. On a physical Android device, `127.0.0.1` refers to the device itself; use the computer's LAN IP in the client configuration if the backend runs on your computer.

---

## 2. Directory Structure

```
studymate-mobile/
├── src/
│   ├── theme/                       # Design tokens, colors, borders & hard shadows
│   ├── types/                       # TypeScript interfaces matching backend models
│   ├── services/
│   │   ├── api/
│   │   │   ├── axiosInstance.ts     # Centralized Axios client (127.0.0.1:8080)
│   │   │   └── index.ts             # Auth, AI, Notes, Progress API services
│   │   └── storage/
│   │       └── index.ts             # AsyncStorage session persistence
│   ├── context/
│   │   └── AuthContext.tsx          # Authentication & session provider
│   ├── components/
│   │   └── common/
│   │       ├── NeoCard.tsx          # Card with solid border & offset shadow
│   │       ├── NeoButton.tsx        # Neo-brutalist pill action button
│   │       ├── NeoInput.tsx         # Styled input with keyboard handling
│   │       └── NeoBadge.tsx         # Tags & status chips
│   ├── navigation/
│   │   ├── RootNavigator.tsx        # Auth vs Main app router
│   │   ├── MainTabNavigator.tsx     # Android Bottom Tab Bar
│   │   └── types.ts                 # Type-safe navigation parameters
│   └── screens/
│       ├── auth/AuthScreen.tsx
│       ├── dashboard/DashboardScreen.tsx
│       ├── ai/AITutorScreen.tsx
│       ├── topics/TopicsScreen.tsx
│       ├── code/CodeScreen.tsx
│       ├── visualize/VisualizeScreen.tsx
│       ├── quiz/QuizScreen.tsx
│       ├── notes/NotesScreen.tsx
│       ├── progress/ProgressScreen.tsx
│       └── profile/ProfileSettingsScreen.tsx
├── App.tsx
├── package.json
└── tsconfig.json
```

---

## 3. Getting Started & Running on Android

### 3.1 Prerequisites
- **Node.js** >= 18
- **JDK 17** (Already configured on Windows 11 host)
- **Android Studio** with Android SDK and an Android Virtual Device (AVD Emulator) running.

### 3.2 Running the Spring Boot Backend
Ensure your existing Spring Boot backend is active on your Windows machine:
```bash
# In the root repository
mvn spring-boot:run
```
The server will listen on `http://localhost:8080`.

### 3.3 Installing Dependencies & Launching Mobile App
Navigate into `studymate-mobile` and install:
```bash
cd studymate-mobile
npm install
```

Start the Metro Bundler:
```bash
npm start
```

In a separate terminal, launch the application on your running Android Emulator:
```bash
npm run android
```

---

## 4. Feature Coverage Verification
- [x] **Authentication:** Email/Password Login & Registration with backend synchronization and guest/demo login fallback.
- [x] **Dashboard:** Greeting, mood selector, search routing, 2x2 live stat cards, Pomodoro focus timer, daily quests checklist, study tips cycler, and quick jump prompts.
- [x] **AI Tutor:** Conversational AI tutor with preserved chat stream, action pills (`[ EXPLAIN SIMPLER ]`, `[ SHOW CODE EXAMPLE ]`, etc.), and one-tap copy.
- [x] **Topic Explainer:** Difficulty levels (Beginner, Intermediate, Advanced) and structured emoji section cards (`📌`, `💡`, `🔑`, etc.).
- [x] **Code Explainer:** Multi-language support (Java, Python, JS, C++, SQL), analysis modes (`Explain Code`, `Find Bugs`, `Optimize`, `Hint Mode`), and chunk breakdown.
- [x] **Visualizer:** AI diagram generation with native SVG rendering, node highlighting, step-by-step walkthrough, and one-tap "Save as Note".
- [x] **Quizzes:** Interactive multiple-choice question challenge, immediate color-coded answer validation, score calculation, and automated progress logging to backend database.
- [x] **Study Notes:** Searchable cards, full-text keyword search, modal note creation/editing, deletion, and diagram note viewer.
- [x] **Progress Analytics:** Topics studied, study streak, quiz score averages, mastery progress bars (Strong vs Needs Practice), and AI next topic recommendation.
- [x] **Profile & Settings:** Student details, backend Gemini API key configuration, and Android host loopback URL manager.

