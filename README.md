🚀 TaskFlow API – Full Stack Task Manager

A full-stack Task Management application built with Node.js, Express, MongoDB, and React (Vite).
It includes secure authentication, role-based access, and CRUD operations for managing tasks.

Features
🔐 Authentication

  User Registration & Login
  Password hashing using bcrypt
  JWT-based authentication
  Protected routes

📋 Task Management

  Create tasks
  View tasks
  Update tasks
  Delete tasks
  
🎨 Frontend

  Built with React + Vite
  Dashboard UI with task management
  API integration using Axios
  
🛡️ Security

  JWT token verification
  Input validation
  Secure API endpoints
  
🏗️ Tech Stack

  Backend
  Node.js
  Express.js
  MongoDB + Mongoose
  JWT (jsonwebtoken)
  bcryptjs
  Frontend
  React.js (Vite)
  Axios
  React Router DOM


🔧 Backend Setup
  Step 1: Go to backend folder
  cd backend
  Step 2: Install dependencies
  npm install
  Step 3: Create .env file
  PORT=5000
  MONGO_URI=your_mongodb_connection_string
  JWT_SECRET=your_secret_key
  Step 4: Start backend server
  node server.js

👉 Server will run on:  http://localhost:5000

🎨 Frontend Setup
  Step 1: Go to frontend folder
  cd frontend
  Step 2: Install dependencies
  npm install
  Step 3: Start frontend
  npm run dev

👉 Frontend will run on:  http://localhost:5173

🔐 Authentication
  JWT token is required for protected routes
  Send token in headers:
