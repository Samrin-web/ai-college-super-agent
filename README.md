# ⚡ AI College Super Agent

> **An Intelligent Multi-Agent System & Document RAG Platform for College Students**

![AI College Super Agent](https://img.shields.io/badge/Architecture-Multi--Agent%20RAG-38BDF8?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active-10B981?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-8B5CF6?style=for-the-badge)

---

## 📌 Overview

**AI College Super Agent** is an interactive web platform that ingests actual university documents (Timetables, Syllabus, Notes, Attendance logs, and Exam Schedules) and uses **specialized sub-agents** coordinated by a central **AI Coordinator Agent** to answer critical academic questions:

- **"Can I reach 75% attendance?"** — Evaluated by the **Attendance Agent**
- **"I have 3 hours. What should I study today?"** — Evaluated by the **Study Planner Agent**
- **"What exams do I have next week?"** — Evaluated by the **Exam Radar Agent**
- **"Which subjects am I weak in?"** — Cross-analyzed by the **Multi-Agent Coordinator**

---

## 🤖 Multi-Agent Architecture

```
                    Student Query
                          ↓
                  AI Coordinator Agent
                          ↓
       ┌──────────────────┼──────────────────┐
       ↓                  ↓                  ↓
Attendance Agent     Study Agent        Exam Agent
       ↓                  ↓                  ↓
       └──────────────────┼──────────────────┘
                          ↓
                 Synthesized Response
```

- 🧠 **AI Coordinator Agent**: Determines query intent, routes sub-tasks, logs reasoning steps, and synthesizes the final response.
- 📊 **Attendance Agent**: Computes overall/subject-wise percentages, safe bunk allowances, and mandatory class targets.
- ⏱️ **Study Agent**: Creates dynamic, chunked hourly study agendas based on exam proximity and syllabus weightage.
- 📅 **Exam Agent**: Calculates exam countdowns, subject priorities, and unit revision strategies.

---

## 🚀 Features

- 📁 **Document Vault (RAG Engine):** Upload custom TXT, MD, JSON notes, or syllabi for instant semantic chunk indexing.
- 🎯 **Interactive Bunk Predictor:** Live sliders to simulate attending or missing future classes with real-time percentage updates.
- ⚡ **Live Thought Stream:** Transparent agent reasoning console showing steps as agents evaluate queries.
- 🎨 **Glassmorphism UI:** Modern dark mode interface with neon agent identity colors and responsive dashboard widgets.

---

## 💻 Local Setup & Running

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ai-college-super-agent.git
   cd ai-college-super-agent
   ```

2. **Launch local dev server:**
   ```bash
   npx serve -l 8080
   ```
   *or*
   ```bash
   python -m http.server 8080
   ```

3. Open **`http://localhost:8080`** in your browser.

---

## 📄 License
MIT License © 2026


## Rectification
- Today's Classes now uses the device's real current weekday instead of a hard-coded Monday.
- Exam countdown now uses the real current date.
- Sunday safely shows no regular classes.
