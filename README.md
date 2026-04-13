# Customer Survey App

## 📌 Description
This is a React-based customer survey application built as part of a Frontend Developer Internship assessment.

The application simulates a kiosk-based survey system where customers can provide feedback through rating and text-based questions.

---

## 🚀 Features
- Dynamic question rendering (easily scalable)
- Supports rating (1–5, 1–10) and text input
- Navigation:
  - Next
  - Previous
  - Skip
- Progress indicator (e.g., 1/5, 2/5)
- Answers stored in localStorage
- Unique session handling for each user
- Submit confirmation dialog
- Thank You screen with auto reset after 5 seconds
- Clean and user-friendly UI

---

## 🛠️ Tech Stack
- React.js
- JavaScript (ES6+)
- Vite
- CSS (inline styling)

---

## 📂 Project Structure
src/
├── components/
│ ├── Welcome.jsx
│ ├── Question.jsx
│ ├── ThankYou.jsx
│
├── data/
│ └── questions.js
│
├── App.jsx
└── main.jsx



---

## ▶️ How to Run the Project

```bash
npm install
npm run dev    
