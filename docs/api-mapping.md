# API Mapping: Existing Spring Boot REST APIs to Mobile Services

## 1. Overview
The React Native mobile client directly consumes the existing Spring Boot backend REST endpoints without modifying or duplicating any backend logic. Below is the exact mapping of endpoints, methods, parameters, and payloads.

---

## 2. Authentication Endpoints (`/api/auth`)

### 2.1 User Registration
- **Method:** `POST`
- **Path:** `/api/auth/register`
- **Request Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "securepassword123"
  }
  ```
- **Response Success (200 OK):**
  ```json
  {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "STUDENT"
  }
  ```
- **Response Error (400 Bad Request):**
  ```json
  {
    "error": "Email already registered"
  }
  ```
- **Mobile Client Service:** `authService.register(name, email, password)`

### 2.2 User Login
- **Method:** `POST`
- **Path:** `/api/auth/login`
- **Request Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "email": "jane@example.com",
    "password": "securepassword123"
  }
  ```
- **Response Success (200 OK):**
  ```json
  {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "STUDENT"
  }
  ```
- **Response Error (401 Unauthorized):**
  ```json
  {
    "error": "Invalid email or password"
  }
  ```
- **Mobile Client Service:** `authService.login(email, password)`

### 2.3 Google OAuth Synchronization
- **Method:** `POST`
- **Path:** `/api/auth/google`
- **Request Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "email": "jane.google@example.com",
    "name": "Jane Google",
    "photoUrl": "https://lh3.googleusercontent.com/..."
  }
  ```
- **Response Success (200 OK):**
  ```json
  {
    "id": 2,
    "name": "Jane Google",
    "email": "jane.google@example.com",
    "role": "GOOGLE",
    "photoUrl": "https://..."
  }
  ```
- **Mobile Client Service:** `authService.googleAuth(payload)`

---

## 3. AI Tutor & Learning Endpoints (`/api/ai`)

### 3.1 AI Tutor Ask
- **Method:** `POST`
- **Path:** `/api/ai/ask`
- **Request Body:**
  ```json
  {
    "question": "Explain QuickSort step by step."
  }
  ```
- **Response Success (200 OK):** `string` (Markdown text response)
- **Mobile Client Service:** `aiService.ask(question)`

### 3.2 Raw AI Prompt
- **Method:** `POST`
- **Path:** `/api/ai/raw`
- **Request Body:**
  ```json
  {
    "prompt": "Custom tailored prompt..."
  }
  ```
- **Response Success (200 OK):** `string` (Markdown text response)
- **Mobile Client Service:** `aiService.rawPrompt(prompt)`

### 3.3 Explain Topic
- **Method:** `GET`
- **Path:** `/api/ai/explain?topic={topic}&level={level}`
- **Query Parameters:**
  - `topic`: e.g., `"Binary Search Trees"`
  - `level`: e.g., `"Beginner" | "Intermediate" | "Advanced"`
- **Response Success (200 OK):** `string` (Structured markdown with emojis `📌`, `💡`, `🔑`, `📦`, `💻`, `⚡`, `⚠️`)
- **Mobile Client Service:** `aiService.explainTopic(topic, level)`

### 3.4 Explain Code
- **Method:** `POST`
- **Path:** `/api/ai/explain-code?language={language}`
- **Headers:** `Content-Type: text/plain`
- **Request Body:** `string` (Raw source code snippet)
- **Response Success (200 OK):** `string` (Markdown formatted with chunk-by-chunk breakdowns and complexity analysis)
- **Mobile Client Service:** `aiService.explainCode(code, language)`

### 3.5 Generate AI Quiz
- **Method:** `GET`
- **Path:** `/api/ai/quiz?topic={topic}&difficulty={difficulty}&count={count}`
- **Query Parameters:**
  - `topic`: e.g., `"Data Structures"`
  - `difficulty`: e.g., `"Beginner" | "Intermediate" | "Advanced"`
  - `count`: e.g., `5` (default: 5)
- **Response Success (200 OK):**
  ```json
  {
    "topic": "Data Structures",
    "questions": [
      {
        "question": "What is the time complexity of searching in a balanced BST?",
        "options": ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        "correctAnswer": "O(log n)",
        "explanation": "A balanced BST divides search space in half at each node."
      }
    ]
  }
  ```
- **Mobile Client Service:** `aiService.generateQuiz(topic, difficulty, count)`

### 3.6 Generate AI Diagram
- **Method:** `GET`
- **Path:** `/api/ai/diagram?topic={topic}`
- **Query Parameters:**
  - `topic`: e.g., `"TCP 3-Way Handshake"`
- **Response Success (200 OK):**
  ```json
  {
    "meta": {
      "title": "TCP 3-Way Handshake",
      "diagramType": "sequence",
      "category": "Networking",
      "steps": [
        { "step": 1, "label": "SYN", "description": "Client sends SYN packet." }
      ]
    },
    "nodes": [
      { "id": "1", "label": "Client", "type": "box", "x": 100, "y": 100 }
    ],
    "edges": [
      { "from": "1", "to": "2", "label": "SYN" }
    ]
  }
  ```
- **Mobile Client Service:** `aiService.generateDiagram(topic)`

### 3.7 Update AI API Key
- **Method:** `POST`
- **Path:** `/api/ai/key`
- **Request Body:**
  ```json
  {
    "key": "AIzaSy..."
  }
  ```
- **Response Success (200 OK):** `"API Key updated"`
- **Mobile Client Service:** `aiService.saveApiKey(key)`

---

## 4. Notes Endpoints (`/api/notes`)

### 4.1 Get All Notes
- **Method:** `GET`
- **Path:** `/api/notes?userId={userId}`
- **Response Success (200 OK):** `Array<Note>`
  ```json
  [
    {
      "id": 101,
      "userId": 1,
      "title": "QuickSort Summary",
      "content": "Divide and conquer algorithm...",
      "topic": "Algorithms",
      "tags": "dsa,sorting",
      "createdAt": "2026-11-04T12:00:00"
    }
  ]
  ```
- **Mobile Client Service:** `noteService.getNotes(userId)`

### 4.2 Search Notes
- **Method:** `GET`
- **Path:** `/api/notes/search?userId={userId}&keyword={keyword}`
- **Response Success (200 OK):** `Array<Note>`
- **Mobile Client Service:** `noteService.searchNotes(userId, keyword)`

### 4.3 Create Note
- **Method:** `POST`
- **Path:** `/api/notes`
- **Request Body:**
  ```json
  {
    "userId": 1,
    "title": "Graph Traversal",
    "content": "BFS uses a Queue while DFS uses a Stack/Recursion.",
    "topic": "Graphs",
    "tags": "dsa,graphs"
  }
  ```
- **Response Success (200 OK):** `Note`
- **Mobile Client Service:** `noteService.createNote(note)`

### 4.4 Update Note
- **Method:** `PUT`
- **Path:** `/api/notes/{id}`
- **Request Body:**
  ```json
  {
    "title": "Updated Title",
    "content": "Updated content...",
    "topic": "Graphs",
    "tags": "dsa,updated"
  }
  ```
- **Response Success (200 OK):** `Note`
- **Mobile Client Service:** `noteService.updateNote(id, note)`

### 4.5 Delete Note
- **Method:** `DELETE`
- **Path:** `/api/notes/{id}`
- **Response Success (204 No Content)**
- **Mobile Client Service:** `noteService.deleteNote(id)`

---

## 5. Progress & Stats Endpoints (`/api/progress`)

### 5.1 Get User Progress
- **Method:** `GET`
- **Path:** `/api/progress?userId={userId}`
- **Response Success (200 OK):** `Array<Progress>`
  ```json
  [
    {
      "id": 1,
      "userId": 1,
      "topicName": "Binary Trees",
      "questionsAttempted": 20,
      "correctAnswers": 16,
      "masteryPct": 80,
      "lastStudied": "2026-11-04T14:30:00"
    }
  ]
  ```
- **Mobile Client Service:** `progressService.getProgress(userId)`

### 5.2 Get User Stats Summary
- **Method:** `GET`
- **Path:** `/api/progress/stats?userId={userId}`
- **Response Success (200 OK):**
  ```json
  {
    "totalTopics": 8,
    "totalQuestions": 65,
    "avgScore": 82,
    "streak": 5
  }
  ```
- **Mobile Client Service:** `progressService.getStats(userId)`

### 5.3 Record Progress (After Quiz)
- **Method:** `POST`
- **Path:** `/api/progress/record`
- **Request Body:**
  ```json
  {
    "userId": 1,
    "topicName": "Dynamic Programming",
    "correctAnswers": 4,
    "totalQuestions": 5
  }
  ```
- **Response Success (200 OK):** `Progress`
- **Mobile Client Service:** `progressService.recordProgress(data)`

