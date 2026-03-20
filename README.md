# 🚀 Task Manager Web App

<div align="center">

✨ A modern full-stack task management application built with MERN stack ✨  

[![Live Demo](https://img.shields.io/badge/Live-Demo-blue?style=for-the-badge&logo=vercel)](https://task-manager-theta-jade.vercel.app)
[![Backend](https://img.shields.io/badge/API-Backend-green?style=for-the-badge&logo=render)](https://task-manager-backend-ay3d.onrender.com)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen?style=for-the-badge&logo=mongodb)]
[![React](https://img.shields.io/badge/Frontend-React-blue?style=for-the-badge&logo=react)]
[![Node.js](https://img.shields.io/badge/Backend-Node.js-green?style=for-the-badge&logo=node.js)]

</div>

---

## 🌐 Live Links

- 🔗 **Frontend:** https://task-manager-theta-jade.vercel.app

- ⚙️ **Backend API:** https://task-manager-backend-ay3d.onrender.com

- 💻 **Repository:** https://github.com/Niteshx1661/Task-Manager  

---


## ✨ Features

📝 Create and manage tasks  

✅ Mark tasks as completed / pending  

❌ Delete tasks    

📋 Real-time task updates    

🎯 Filter tasks (All / Completed / Pending)  

🕒 Timestamp tracking    

🎨 Modern UI with smooth interactions  

---

## 🧠 Tech Stack

### 🖥️ Frontend
- React (Vite)
- Tailwind CSS (via CDN)
- Axios

### ⚙️ Backend
- Node.js
- Express.js
- REST API

### 🗄️ Database
- MongoDB Atlas

### ☁️ Deployment
- Vercel (Frontend)
- Render (Backend)

---

## 🏗️ Architecture  

User → React UI → Axios → Express API → MongoDB Atlas

---

### 🔄 Flow:  

1. User interacts with UI  
 
2. Axios sends API request  
 
3. Express handles logic  
 
4. MongoDB stores/retrieves data  
 
5. Response updates UI instantly 

---

## 📡 API Endpoints

| Method | Endpoint              | Description            |
|--------|-----------------------|------------------------|
| GET    | /api/tasks            | Fetch all tasks        |
| POST   | /api/tasks            | Create a new task      |
| PUT    | /api/tasks/:id        | Update task status     |
| DELETE | /api/tasks/:id        | Delete a task          |

---

## 🗄️ Data Model

```js
{
  title: String,
  description: String,
  status: Boolean,
  created_at: Date
}
```

---

## ⚙️ Local Setup

### 1️⃣ Clone repo
```bash
git clone https://github.com/Niteshx1661/Task-Manager.git
cd Task-Manager
```

---

### 2️⃣ Backend Setup
```bash
cd backend
npm install
```

Create .env:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Run:
```bash
npm run dev
```

---

### 3️⃣ Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 🚀 Deployment Details
| Service  | Platform      | Purpose     |
| -------- | ------------- | ----------- |
| Frontend | Vercel        | UI Hosting  |
| Backend  | Render        | API Hosting |
| Database | MongoDB Atlas | Cloud DB    |

---

## ⚠️ Important Notes

⏳ Backend may take 30–50 seconds to respond initially (Render free tier)  

🌐 Ensure correct API URL is used in frontend  

🔐 Environment variables must be configured properly

---

## 🔮 Future Improvements

🔐 User Authentication (JWT)  

📅 Task scheduling & reminders  

🌙 Dark mode  

📱 Mobile-first optimization  

📊 Analytics dashboard

---

## 🧪 Testing Checklist  
✔️ Create task  

✔️ Toggle status  

✔️ Delete task  

✔️ Filter tasks  

✔️ API working

--- 

## 👨‍💻 Author
**Nitesh Patil**  
B.Tech (Computer Science Engineering)

---

## ⭐ Show Your Support  

If you like this project:  

👉 Give it a ⭐ on GitHub  

👉 Share feedback

---

<div align="center">
🔥 Built by Nitesh with passion & precision 🔥
</div> 



