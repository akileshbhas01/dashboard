# 🚀 PM Dashboard — Beginner's Setup Guide

A Project Management Dashboard built with React + Vite + Bootstrap.

---

## 📦 What's Inside

```
pm-dashboard/
├── index.html                  ← HTML entry point
├── vite.config.js              ← Vite configuration
├── package.json                ← Project dependencies
└── src/
    ├── main.jsx                ← App entry point
    ├── App.jsx                 ← Root component (navigation)
    ├── index.css               ← All custom styles
    ├── context/
    │   └── AppContext.jsx      ← Global state (all data lives here)
    ├── components/
    │   ├── Sidebar.jsx         ← Left navigation menu
    │   ├── Modal.jsx           ← Reusable popup window
    │   └── FormInput.jsx       ← Reusable form fields
    └── pages/
        ├── Dashboard.jsx       ← Stats + Kanban drag-and-drop board
        ├── Employees.jsx       ← Employee CRUD
        ├── Projects.jsx        ← Project CRUD
        └── Tasks.jsx           ← Task CRUD
```

---

## 🖥️ How to Run (Step by Step — No Terminal Needed for Opening!)

### Step 1 — Install Node.js
1. Go to https://nodejs.org
2. Click the big green **LTS** button to download
3. Run the installer (click Next → Next → Install → Finish)
4. After install, restart your computer once

### Step 2 — Install VS Code (if you don't have it)
1. Go to https://code.visualstudio.com
2. Download and install it

### Step 3 — Open this project in VS Code
1. Extract the zip file you downloaded
2. Open VS Code
3. Click **File → Open Folder**
4. Select the `pm-dashboard` folder
5. VS Code will open the project

### Step 4 — Open the Terminal in VS Code
1. In VS Code, click **Terminal** in the top menu
2. Click **New Terminal**
3. A terminal panel opens at the bottom

### Step 5 — Install packages (ONE TIME ONLY)
Type this and press Enter:
```
npm install
```
Wait for it to finish (takes 1–2 minutes the first time)

### Step 6 — Start the app
Type this and press Enter:
```
npm run dev
```

### Step 7 — Open in browser
After running the command, you'll see:
```
  ➜  Local:   http://localhost:5173/
```
Hold **Ctrl** and click that link, OR open your browser and go to:
**http://localhost:5173**

✅ The app is now running!

---

## 🛑 How to Stop the App
In the VS Code terminal, press **Ctrl + C**

---

## ✨ Features

| Page | What you can do |
|------|----------------|
| Dashboard | See stats + drag tasks between kanban columns |
| Employees | Add, view, edit, delete team members |
| Projects | Create projects, assign employees, set dates |
| Tasks | Add tasks linked to projects, assign employees |

---

## 🧠 Beginner Concepts Used

| Concept | Simple Meaning |
|---------|---------------|
| `useState` | Store a value that updates the screen when it changes |
| `useEffect` | Run code when something changes |
| `useContext` | Share data between all pages without passing props |
| React Hook Form | Manage form inputs and submit easily |
| Yup | Define rules for form validation |
| `draggable` + `onDrop` | HTML5 drag and drop (built into browsers, no library needed) |
| `.map()` | Loop through a list and show each item |
| `.filter()` | Get only items that match a condition |

---

## 🎨 Tech Stack

- **React 18** — UI framework
- **Vite** — Fast development server
- **Bootstrap 5** — CSS framework for styling
- **React Hook Form** — Form management
- **Yup** — Form validation
- **@hookform/resolvers** — Connects Yup to React Hook Form
- **Context API** — Global state (like simple Redux)
- **HTML5 Drag & Drop API** — Kanban board (no extra library!)
