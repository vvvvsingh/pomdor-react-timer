# React Pomodoro Timer ⏱️

A single-page **Pomodoro (focus) timer** built with React.  
Switch between **work** and **break** modes, track completed focus sessions, and manage your time with a clean UI.

---

## 📸 Screenshot


![App Screenshot](./ss1.png)
![App Screenshot](./ss2.png)
---

## ✨ Features

- Single-page React app (no routing)
- 25-minute work / 5-minute break (configurable in code)
- Start / pause / reset controls
- Skip to next mode
- Visual progress bar
- Tracks completed work sessions
- Responsive, modern UI

---

## 🧱 Tech Stack

- React (Hooks)
- JavaScript (ES6+)
- CSS (no framework)

---

## 📂 Project Structure

```text
react-pomodoro-timer/
├─ src/
│  ├─ App.js        # Timer logic + UI
│  ├─ App.css       # Component styles
│  ├─ index.js      # React entry
│  └─ index.css     # Global styles
├─ package.json
└─ README.md
```
## Install & Run
cd react-pomodoro-timer
npm install
npm start


Open:
http://localhost:3000

Build for Production
npm run build

🔧 Customization

You can easily tweak:

Work & break durations in App.js

Colors and theme in App.css

Add sound alerts when a session ends

Add long breaks after N focus sessions
