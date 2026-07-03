# ✅ Smart To-Do App with AI Prioritiser

A full-stack to-do app where every task you add is automatically labeled **urgent**, **normal**, or **low** priority by AI.
Built with **React + Python (FastAPI) + MongoDB + OpenAI**.

---

## 🗂️ Project Structure

```
smart-todo-app/
├── backend/
│   ├── main.py              # FastAPI app entry point
│   ├── db.py                # MongoDB connection
│   ├── requirements.txt     # Python dependencies
│   ├── .env.example         # Environment variable template
│   └── routes/
│       └── tasks.py         # CRUD routes + AI prioritisation logic
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── App.jsx              # Root component — state & logic
        ├── index.css            # Global styles
        ├── main.jsx              # React entry point
        └── components/
            ├── TaskInput.jsx     # Add-task input box
            ├── FilterBar.jsx     # Filter by priority
            ├── TaskList.jsx      # Renders task list / empty state
            └── TaskItem.jsx      # Single task row with badge

```

---

## ⚙️ Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| Python | 3.9+ | https://python.org |
| Node.js | 18+ | https://nodejs.org |
| MongoDB | Any (local) | https://mongodb.com/try/download/community |
| OpenAI API Key | — | https://platform.openai.com |

---

## 🚀 Setup & Run

### Step 1 — Backend

```bash
cd smart-todo-app/backend

python -m venv venv
source venv/bin/activate        # Mac/Linux
venv\Scripts\activate           # Windows

pip install -r requirements.txt

cp .env.example .env
```

Open `.env` and add your key:

```
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxx
MONGO_URI=mongodb://localhost:27017
```

Run it:

```bash
uvicorn main:app --reload --port 8000
```

✅ `Uvicorn running on http://127.0.0.1:8000`

---

### Step 2 — MongoDB

```bash
# Mac (Homebrew)
brew services start mongodb-community

# Windows
mongod

# Linux
sudo systemctl start mongod
```

The `smart_todo` database and `tasks` collection are created automatically.

---

### Step 3 — Frontend

```bash
cd smart-todo-app/frontend

npm install
npm run dev
```

✅ Visit: **http://localhost:5173**

---

## 💡 How to Use

1. Type a task into the input box, e.g. *"Submit internship assignment by tonight"*
2. Press Enter — AI reads it and tags it **Urgent**, **Normal**, or **Low**
3. Click the circle to mark a task complete
4. Use the filter pills to view tasks by priority
5. Click the trash icon to delete a task

---

## 🛠️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Fetch all tasks |
| POST | `/api/tasks` | Add a task → AI labels priority → saved |
| PATCH | `/api/tasks/{id}` | Toggle completed true/false |
| DELETE | `/api/tasks/{id}` | Delete a task |

---

## 🧠 How the AI Prioritisation Works

When you add a task, the backend sends the task title to OpenAI with this system prompt:

> "You are a task prioritisation assistant. Given a task title, respond with EXACTLY one word: 'urgent', 'normal', or 'low'."

The response is saved directly as the task's `priority` field in MongoDB. If the AI call fails for any reason, it safely defaults to `normal` so the app never breaks.

---

## 🔑 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite |
| Styling | Custom CSS (dark theme) |
| Backend | Python + FastAPI |
| AI | OpenAI GPT-3.5-turbo |
| Database | MongoDB (via PyMongo) |

---

## 🎯 Interview Demo Tip

Add a task live during your interview like *"Prepare for MarketsandMarkets technical round tonight"* and show it get tagged **Urgent** in real time. Then walk through: React state → FastAPI route → OpenAI call → MongoDB save → response back to UI. One demo, entire JD covered.
