# Employee Management System (MERN + Redux Toolkit + Tailwind CSS)

A full-stack Employee Management System where an admin can create, view, search, filter, update, and delete employee records through a responsive dashboard.

## Tech Stack
- **Frontend:** React.js (Vite), Redux Toolkit, Axios, Tailwind CSS v4, Lucide Icons
- **Backend:** Node.js (ES Modules), Express.js, Mongoose
- **Database:** MongoDB (Local)

## Project Structure
```text
Employee-Management-System/
├── backend/
│   ├── config/db.js
│   ├── controllers/employeeController.js
│   ├── middleware/errorHandler.js
│   ├── models/Employee.js
│   ├── routes/employeeRoutes.js
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/employeeApi.js
│   │   ├── components/
│   │   │   ├── EmployeeDetailModal.jsx
│   │   │   ├── EmployeeFormModal.jsx
│   │   │   ├── EmployeeTable.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── SearchFilterBar.jsx
│   │   │   └── StatsCards.jsx
│   │   ├── store/
│   │   │   ├── employeeSlice.js
│   │   │   └── store.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── vite.config.js
└── README.md
```

## Prerequisites
- Node.js (v18+)
- MongoDB Community Server running locally on `mongodb://127.0.0.1:27017`

## Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in `backend/` (refer to `.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/employee_management
```
Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup
Open a new terminal:
```bash
cd frontend
npm install
```
Create a `.env` file in `frontend/`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start the frontend dev server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/employees` | Get all employees (supports `?search=` & `?status=`) |
| `GET` | `/api/employees/:id` | Get single employee details |
| `POST` | `/api/employees` | Create a new employee |
| `PUT` | `/api/employees/:id` | Update an employee |
| `DELETE` | `/api/employees/:id` | Delete an employee |