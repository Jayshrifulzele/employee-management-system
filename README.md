# Employee Management System

A full-stack web application to manage employees and their addresses, with **role-based login** for Admin and Employee users.

🔗 **Live Demo:** [https://employee-management-system-beta-lilac.vercel.app](https://employee-management-system-beta-lilac.vercel.app)

> Note: The backend runs on a free server, so the first load may take up to 50 seconds.

## Screenshots

![Login](screenshorts/login.png)
![Dashboard](screenshorts/dashboard.png)
![Employees](screenshorts/employees.png)
![Employees](screenshorts/addresses.png)
![My Profile](screenshorts/profile.png)

## Features

- **Role-based access:** Admin manages all records; an Employee can only view their own profile and address
- Secure login with **JWT** (short-lived access token + refresh token in an httpOnly cookie) and **bcrypt** password hashing
- Employee and Address **CRUD** (add, view, edit, delete)
- Dashboard with employee statistics and charts (Recharts)
- Search, salary filter, sorting and pagination
- Cascading **cities → State → City** dropdowns
- Multi-language UI: English, Hindi, Marathi, Spanish (i18next)
- Login rate limiting, protected routes and backend role checks

## Roles

| Feature                        | Admin | Employee |
| ------------------------------ | ----- | -------- |
| Login                          | Yes   | Yes      |
| Dashboard                      | Yes   | No       |
| Manage employees and addresses | Yes   | No       |
| View own profile and address   | No    | Yes      |

Role checks happen on **both** the frontend (protected routes) and the backend (middleware), so API calls are protected even if the frontend is bypassed.

## Tech Stack

**Frontend:** React, Vite, React Router, Bootstrap, Recharts, i18next

**Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs, Helmet, express-rate-limit

## Project Structure

```
├── src/                 # React frontend
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── routes/          # ProtectedRoute
│   ├── utils/
│   └── locales/         # en, hi, mr, es
└── server/              # Express backend
    ├── config/          # Database connection
    ├── models/          # Admin, Employee, Address
    ├── routes/          # auth, employees, addresses, me
    ├── middleware/      # JWT + role check
    └── scripts/         # createAdmin and test scripts
```

## API Overview

| Method                 | Endpoint               | Access         |
| ---------------------- | ---------------------- | -------------- |
| POST                   | `/api/auth/login`      | Public         |
| POST                   | `/api/auth/refresh`    | Logged-in user |
| POST                   | `/api/auth/logout`     | Logged-in user |
| GET, POST              | `/api/employees`       | Admin          |
| PUT, DELETE            | `/api/employees/:id`   | Admin          |
| GET                    | `/api/employees/stats` | Admin          |
| GET, POST, PUT, DELETE | `/api/addresses`       | Admin          |
| GET                    | `/api/me`              | Employee       |

## Getting Started

### Prerequisites

- Node.js
- A MongoDB database (local or MongoDB Atlas)

### 1. Clone the repository

```bash
git clone https://github.com/jayshrifulzele/employee-management-system.git
cd employee-management-system
```

### 2. Run the backend

```bash
cd server
npm install
```

Create a `server/.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_REFRESH_SECRET=another_long_random_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Create the first admin account (run once), then start the server:

```bash
node scripts/createAdmin.js
npm run dev
```

### 3. Run the frontend

From the project root, in a new terminal:

```bash
npm install
npm run dev
```

Open `http://localhost:5173` and log in as **Admin**. Employees can log in once the Admin sets a password for them from the Add or Edit Employee page.

## What I Learned

- Designing role-based access control with JWT, middleware and protected routes
- Access and refresh token flow with httpOnly cookies
- Building REST APIs with Express and MongoDB
- Password hashing and secure handling of environment variables

## Future Improvements

- Employee change-password and forgot-password
- Employee self-service profile edit
- Deployment with live demo link
