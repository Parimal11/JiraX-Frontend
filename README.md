
# JiraX AI - Intelligent Issue Management

JiraX AI is a modern, AI-powered prototype of an issue management system that integrates directly with GitHub. It uses Gemini 3 models to analyze backlogs, plan sprints, and diagnose UI bugs visually.

## 🏗 Architecture Diagram (ASCII)

```text
+-----------------------+      +-----------------------+      +-----------------------+
|                       |      |                       |      |                       |
|   Frontend (Next.js)  |----->|   Backend (FastAPI)   |----->|   Gemini 3 LLM        |
|   (React/Tailwind)    |      |   (Python/SQLite)     |      |   (AI Analysis)       |
|                       |      |                       |      |                       |
+-----------------------+      +-----------------------+      +-----------------------+
           |                               |
           |                               |
           v                               v
+-----------------------+      +-----------------------+
|                       |      |                       |
|   GitHub API          |      |   SQLite Database     |
|   (Issues/Repos)      |      |   (Sprint Storage)    |
|                       |      |                       |
+-----------------------+      +-----------------------+
```

## 🚀 Setup Instructions

### Backend
1. `cd backend`
2. `pip install -r requirements.txt`
3. `export GEMINI_API_KEY=your_key`
4. `export GITHUB_TOKEN=your_github_token`
5. `uvicorn main:app --reload`

### Frontend
1. The frontend is built with React 18+ and Tailwind.
2. Ensure you have Node.js installed.
3. Run `npm install` and `npm start`.

## 📍 Judge Demo Flow

### Step 1: Connect a Repository
Go to **Repo Analysis**, enter a GitHub URL (e.g., `https://github.com/facebook/react`), and click **Analyze Now**. This fetches real-time issues using the GitHub API.

Any other repos of your choice can also be use to test the application


### Step 2: Explore Issues & AI Autopilot
Navigate to **Issues**. You'll see a list of live GitHub issues. Click **Analyze AI** on any row. The AI (Gemini) will summarize the issue, estimate hours, and suggest a code solution.

### Step 3: AI Sprint Planning
Go to **Sprint Planner**. Click **AI Sprint Generation**. The system analyzes the backlog and team contributors, then outputs a full sprint proposal with task assignments and a "Health Score".

### Step 4: Visual Diagnosis
Go to **Visual Bug**. Upload a screenshot of a broken UI. JiraX AI uses Gemini Vision to pinpoint CSS errors or layout inconsistencies.

## 🛠 Tradeoffs & Edge Cases

### Tradeoffs
1. **Gemini 3 vs Speed**: We use Gemini 3 for higher accuracy in coding tasks, even if it adds slight latency compared to smaller models.
2. **Client-side vs Server-side**: In this prototype, some AI calls can be made directly from the frontend to ensure a "working" demo even if the user doesn't have the backend container running.
3. **SQLite**: Used for simplicity and zero-config deployment.

### Edge Cases Handled
- **Empty Repos**: Gracefully shows "No issues found".
- **Large Backlogs**: Fetches only the top 50 active issues to prevent token overflow.
- **Invalid URLs**: Validates GitHub URL structure before fetching.
- **Network Errors**: Provides toast-like error messaging for API failures.

## 🚢 Deployment
- **Backend**: Can be deployed to Render .
- **Frontend**: Easily deployed to Vercel/Netlify.
