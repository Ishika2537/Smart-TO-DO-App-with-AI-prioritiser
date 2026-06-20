# ✅ Smart To-Do App with AI Prioritiser

A full-stack to-do app where every task you add is automatically labeled **urgent**, **normal**, or **low** priority by AI.
Built with **React + Python (FastAPI) + MongoDB + Google Gemini API**.

If the AI call ever fails (no quota, no internet, bad key), the app automatically falls back to a free, built-in keyword-matching system — so it never breaks

## 🗂️ Project Structure

```
smart-todo-app/
├── backend/
│   ├── main.py              # FastAPI app entry point
│   ├── db.py                # MongoDB connection
│   ├── requirements.txt     # Python dependencies
│   ├── .env                 # Environment variables (you create this)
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

## ⚙️ Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| Python | 3.11 or 3.12 (avoid 3.13 — packaging issues on Windows) | https://python.org |
| Node.js | 18+ | https://nodejs.org |
| MongoDB | Any (local) | https://mongodb.com/try/download/community |
| Google Gemini API Key | Free tier | https://aistudio.google.com/app/apikey |

---
## 🚀 Setup & Run

### Step 1 — Backend

```bash
cd smart-todo-app/backend

py -3.12 -m venv venv
venv\Scripts\activate           # Windows
source venv/bin/activate        # Mac/Linux

pip install -r requirements.txt
```

Create a `.env` file in the `backend` folder with exactly this content:

```
GEMINI_API_KEY=your-gemini-key-here
MONGO_URI=mongodb://localhost:27017
```

Get your free Gemini key from: **https://aistudio.google.com/app/apikey**

Run the server:

```bash
uvicorn main:app --reload --port 8000
```

✅ You should see: `Uvicorn running on http://127.0.0.1:8000` — leave this terminal open.

---
### Step 2 — MongoDB

```bash
# Windows — check services.msc for "MongoDB Server", or run:
"C:\Program Files\MongoDB\Server\<your-version>\bin\mongod.exe" --dbpath="C:\data\db"

# Mac (Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

The `smart_todo` database and `tasks` collection are created automatically — no manual setup needed.

---

### Step 3 — Frontend
Open a **second** terminal (keep the backend running in the first):

```bash
cd smart-todo-app/frontend

npm install
npm run dev
```

✅ Visit: **http://localhost:5173**

## 💡 How to Use

1. Type a task into the input box, e.g. *"Submit the bill by tonight"*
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

When you add a task, the backend sends the task title to **Gemini 1.5 Flash** with this prompt:

> "You are a task prioritisation assistant. Given a task title, respond with EXACTLY one word: 'urgent', 'normal', or 'low'."

The response is saved directly as the task's `priority` field in MongoDB.

**If Gemini fails for any reason** (no API key, no internet, rate limit), the backend automatically switches to a **free, offline keyword-matching system** instead of crashing or defaulting blindly:

- Words like *"today," "asap," "submit," "deadline," "exam"* → labeled **Urgent**
- Words like *"someday," "eventually," "maybe"* → labeled **Low**
- Everything else → **Normal**

This means the app always works, with or without an active AI connection — a deliberate resilience pattern worth highlighting in an interview.

---
## 🔑 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite |
| Styling | Custom CSS (dark theme) |
| Backend | Python + FastAPI |
| AI | Google Gemini 1.5 Flash (with free keyword fallback) |
| Database | MongoDB (via PyMongo) |

---
## 🩹 Troubleshooting

| Problem | Fix |
|---|---|
| `pydantic-core` fails to build on `pip install` | You're likely on Python 3.13. Reinstall using Python 3.11 or 3.12 instead. |
| `GEMINI ERROR: No API_KEY or ADC found` | Your `.env` file is missing, misnamed (check it's not `.env.txt`), or the key line has a typo. |
| `mongod: command not found` | MongoDB isn't in your PATH — check `services.msc` to see if it's already running as a service instead. |
| `CORS error` in browser console | Make sure the backend is running on port 8000 exactly, and the frontend on 5173. |
| Tasks always show "Normal" | Check your backend terminal for a `GEMINI ERROR` line — if present, the AI call is failing and the keyword fallback is being used instead. |
