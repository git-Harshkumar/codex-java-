# Architecture Analysis: StudyMate Web to React Native Android

## 1. Executive Summary
This document provides a comprehensive technical analysis of the existing **StudyMate AI** platform, comprising a **Spring Boot (Java 17)** backend with MySQL database and a **React.js** web application with a distinctive **Neo-Brutalist** design system.

The objective is to design and develop a native Android application using **React Native CLI** that directly integrates with the existing Spring Boot backend REST APIs, reuses existing database schemas and business logic without backend modifications, and provides an authentic, high-performance native Android user experience.

---

## 2. Existing Web Frontend Architecture (`studymate-frontend`)

### 2.1 Technology Stack
- **Framework:** React 18.3.1 (Vite bundler)
- **Styling / Design System:** Custom Neo-Brutalist design tokens (`#1A1A1A` 3px solid borders, hard drop shadows `6px 6px 0px #1A1A1A`, rounded pill buttons `borderRadius: 100px`, pastel surfaces: `#FAF6EC` cream, `#C9B8F5` lavender, `#F5A868` orange, `#F5D876` butter yellow, `#8FD6B0` mint green).
- **Icons:** `lucide-react`
- **Flow / Diagramming:** `@xyflow/react` (React Flow)
- **Auth Provider:** Firebase Authentication (Google OAuth popup) + Spring Boot native email/password authentication.
- **State Management:** React local state (`useState`, `useEffect`) lifted to `App.jsx` with persistent tab containers and `localStorage` caching for user session, active topic prompt, and moods/quests.

### 2.2 Views and User Workflows
1. **AuthView (`/auth`):**
   - Toggle between Login and Registration.
   - Email and Password credentials submitted to `/api/auth/login` and `/api/auth/register`.
   - Google Sign-In with popup via Firebase; ID token / profile synchronized with `/api/auth/google`.
   - Error messages rendered with neo-brutalist alert callouts.

2. **DashboardView (`Dashboard`):**
   - Dynamic greeting with current student name and quick mood selectors (`🎯 Deep Focus`, `⚡ Grinding DSA`, `☕ Quick Review`, `🚀 Exam Cram`).
   - Integrated AI search query bar with tab selector (`AI Tutor`, `Topics`, `Quizzes`, `Code`) routing straight into feature modules.
   - Live Stat Cards: Topics Studied, Study Streak, Quiz Average, and Questions Attempted fetched from `/api/progress/stats`.
   - Daily Streak Check-in & Quests tracker persisted locally.
   - Built-in Pomodoro focus timer with mode switcher (Focus 25m, Short Break 5m, Long Break 15m, Custom) and circular countdown.
   - Curated Study Tips carousel (Active Recall, Feynman Technique, Spaced Repetition, etc.).
   - Quick Prompts pills for instant navigation into explanations and tutor questions.

3. **AITutorView (`AI Tutor`):**
   - Conversational AI tutor interface consuming `/api/ai/ask`.
   - Preserved chat history across tab switches.
   - Quick action pills: `[ EXPLAIN SIMPLER ]`, `[ SHOW CODE EXAMPLE ]`, `[ TEST MY KNOWLEDGE ]`, `[ REAL-WORLD ANALOGY ]`.
   - Code block syntax highlighting with instant `COPY` clipboard functionality.
   - Markdown parsing supporting bold, italic, code formatting, and emoji bullet lists.

4. **TopicExplainerView (`Topics`):**
   - Topic input with learning level selector (`Beginner`, `Intermediate`, `Advanced`).
   - Consumes `/api/ai/explain?topic=...&level=...`.
   - Structured chunk renderer parsing emoji sections (`📌 Concept`, `💡 Why it matters`, `🔑 Key concepts`, `📦 Real-world analogy`, `💻 Code snippet`, `⚡ Pro tips`, `⚠️ Common pitfalls`).
   - Alternative explanation prompts: "Explain like I'm 5", "Explain with sports analogy", "Provide ASCII diagram".

5. **CodeExplainerView (`Code`):**
   - Code editor / input box with multi-language selector (`Auto`, `Java`, `Python`, `JavaScript`, `C++`, `C`, `TypeScript`, `SQL`, `Kotlin`).
   - Language auto-detection engine inspecting syntax keywords and patterns.
   - Modes: `Explain Code`, `Find Bugs`, `Optimize`, `Generate Tests`, `Hint Mode (Don't reveal solution)`.
   - Consumes `/api/ai/explain-code?language=...` and `/api/ai/raw`.
   - Detailed chunk breakdown with variable tracing and Big-O time/space complexity analysis.

6. **VisualizerView (`Visualize`):**
   - Consumes `/api/ai/diagram?topic=...` returning structured diagram graphs (nodes, edges, node types, walkthrough steps).
   - Interactive canvas with pan, zoom, fit, and node highlights.
   - Walkthrough player with step-by-step guidance.
   - AI Q&A panel for asking questions about the active diagram.
   - Export / Save diagram as note directly to `/api/notes`.

7. **QuizView (`Quizzes`):**
   - Quiz generator specifying topic, difficulty level, and question count.
   - Consumes `/api/ai/quiz?topic=...&difficulty=...&count=...`.
   - Interactive multiple-choice card evaluation with instant Neo-brutalist feedback (Mint `#8FD6B0` for correct, Red `#FFCDD2` for wrong).
   - Real-time score tallying and automated progress logging to `/api/progress/record` on quiz completion.

8. **NotesView (`Notes`):**
   - Study notes library fetching all saved cards from `/api/notes?userId=...`.
   - Full-text search consuming `/api/notes/search?userId=...&keyword=...`.
   - Note creation, editing (`PUT /api/notes/{id}`), and deletion (`DELETE /api/notes/{id}`).
   - Tags filter and color-coded cards.
   - Specialized rendering for saved visualizer diagram payloads.

9. **ProgressView (`Progress`):**
   - Analytics dashboard consuming `/api/progress?userId=...` and `/api/progress/stats?userId=...`.
   - Metric overview cards (Topics Studied, Study Streak, Quiz Average, Questions Attempted).
   - "Strong Topics" (mastery >= 70%) and "Needs Practice" (mastery < 70%) progress bars.
   - AI Recommended next topic to study based on weakest mastery.

10. **ProfileSettingsView (`Settings`):**
    - Student profile information display.
    - AI API key configuration saving to `/api/ai/key`.
    - Default difficulty preference selector.
    - Logout trigger.

---

## 3. Existing Spring Boot Backend Architecture

### 3.1 Framework & Core Modules
- **Spring Boot 3.x / Java 17**
- **Spring Web (REST Controllers):** CORS enabled (`@CrossOrigin(originPatterns = "*")`).
- **Spring Data JPA & Hibernate:** Backed by MySQL / local relational database.
- **Google Generative AI (Gemini):** Integrated via `AIService` (`GeminiService` / `MockAIService`).
- **Controllers:**
  - `AuthController.java` (`/api/auth`)
  - `AIController.java` (`/api/ai`)
  - `NoteController.java` (`/api/notes`)
  - `ProgressController.java` (`/api/progress`)

### 3.2 Security and Session Management
- Stateless REST structure with user identity anchored by `userId` (numeric `Long` or hashed identifier from client).
- Email & password authentication verifies credentials and returns user payload `{ id, name, email, role }`.
- Google authentication creates or fetches existing user records and returns user profile payload.
- All subsequent notes and progress requests supply `userId` query parameter or body payload.

---

## 4. React Native Android Architecture & Technical Decisions

### 4.1 Native Mobile Paradigm vs Web
| Concern | Web Implementation | React Native Android Solution |
| :--- | :--- | :--- |
| **Routing / Nav** | Single page state toggle (`activeTab`) | Native Stack & Bottom Tab Navigation (`@react-navigation`) |
| **Networking** | Browser `fetch` to `localhost:8080` | Centralized `Axios` client targeting Android host `http://10.0.2.2:8080` or live backend |
| **Secure Storage** | Browser `localStorage` | Encrypted storage (`react-native-encrypted-storage` or `react-native-keychain` / Async storage) |
| **Visualizer Canvas** | React Flow (`@xyflow/react`) | Native SVG canvas (`react-native-svg`) with gesture responder and pan/zoom |
| **Safe Areas** | Fixed CSS padding | `react-native-safe-area-context` handling status bars, notches, navigation pill bars |
| **Neo-Brutalism** | CSS `box-shadow: 6px 6px 0px #1A1A1A` | Pure React Native `StyleSheet` simulation (border + offset layer / elevation) ensuring crisp rendering on Android |

### 4.2 Key Android Specifics
1. **Host Loopback:** Android Emulator uses `10.0.2.2` to access the development machine's `localhost`. React Native configuration will default to `http://10.0.2.2:8080` in development and support environment overrides.
2. **Cleartext Traffic:** Android 9+ blocks cleartext HTTP by default. `android:usesCleartextTraffic="true"` is configured in `AndroidManifest.xml` for local development.
3. **Android Hardware Back Button:** React Navigation handles back navigation seamlessly across all stacks and tabs.

