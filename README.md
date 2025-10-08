README File**

Create a `README.md` file in your project root. Example:

```markdown
# Candidate Referral System

## Features
- Fetch all candidates
- Fetch candidate by ID
- Supports filtering candidates by status or job (optional enhancement)
- Backend built with Node.js + Express

# Folder Structures
- Referral Management System (Main folder)
- Management (Frontend React Folder)
- Backend Folder.


## Check Postman API
Run backend for node form.js file and after check "http://localhost:5000/api/candidates", using the data.



# Referral Management System

A full-stack web application built using **React (frontend)**, **Node.js + Express + Multer (backend)**, and **MongoDB** as the database.
This project allows managing and referring candidates efficiently through an interactive dashboard.


## 🚀 Features

* Candidate data management (add, view, update, delete)
* File upload using Multer (e.g., resumes)
* REST API integration between frontend and backend
* MongoDB database connectivity with Mongoose
* Responsive React UI with real-time updates

---

## 🗂️ Project Structure

```
management/
│
├── Backend/               # Node.js + Express server
│   ├── server.js          # Entry point of backend
│   ├── routes/            # API routes
│   ├── models/            # Mongoose schemas
│   └── uploads/           # Uploaded files via Multer
│
├── src/                   # React frontend
│   ├── components/
│   ├── ALL pages/ 
│   └── Style / All pages
│
├── App.js/                 # Production build (after npm run build)
├── public/                # Static files for React
├── package.json           # Frontend dependencies
└── README.md

## ⚙️ Prerequisites

Make sure you have installed:

* [Node.js](https://nodejs.org/)
* [MongoDB](https://www.mongodb.com/)
* npm or yarn

---

## 🖥️ Steps to Run the Project Locally

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/management.git
cd management
```

### 2️⃣ Install Frontend Dependencies

```bash
cd management
npm install
```

### 3️⃣ Install Backend Dependencies

```bash
cd ../Backend
npm install
```

### 4️⃣ Setup Environment Variables

Create a `.env` file inside the Backend folder and add:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/referral_management
```

### 5️⃣ Run the Backend Server

```bash
cd Backend
node form.js
```

Server will start on: `http://localhost:5000` and conntect mangoDB database.

### 6️⃣ Run the Frontend

Open another terminal:

```bash
cd src
npm start
```

Frontend will start on: `http://localhost:3000`

## 📄 API Documentation

You can import the Postman collection provided in `/Backend` to test the APIs.

API - http://localhost:5000/api/candidates

## 🧑‍💻 Author

Shivam Shailendra Dubey
Full Stack Developer 
