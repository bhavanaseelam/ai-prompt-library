# AI Prompt Library

## 📌 Overview
This is a full-stack web application that allows users to create, view, and manage AI prompts. It also tracks how many times each prompt is viewed using Redis.

---

## 🚀 Features
- Create new prompts
- View all prompts
- View detailed prompt information
- Track view count using Redis
- Full-stack integration (Django + React)

---

## 🛠️ Tech Stack

### Backend:
- Django
- SQLite
- Redis

### Frontend:
- React (Vite)
- JavaScript

---

## ⚙️ Setup Instructions

### 1. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python manage.py runserver

2. Start Redis
Download Redis for Windows
Run redis-server.exe
3. Frontend Setup
cd frontend
npm install
npm run dev
🌐 API Endpoints
GET /prompts/ → Get all prompts
POST /prompts/create/ → Create prompt
GET /prompts/<id>/ → Get prompt details + view count
📊 Example Output
{
  "id": 1,
  "title": "Cyberpunk City",
  "content": "A futuristic city...",
  "complexity": 5,
  "view_count": 10
}
💡 Key Concept

Redis is used to store and increment the number of views for each prompt efficiently without affecting the main database.

👩‍💻 Author

Bhavana Seelam