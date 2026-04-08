# SmartCare - Patient Appointment and Medical History Management System

A complete full-stack web application for efficient healthcare management built with Node.js, Express, PostgreSQL, and React.

## System Features
- **Role-based Dashboards:** Dedicated panels for Patient, Doctor, and Admin.
- **Premium Custom Design:** Minimalistic, modern aesthetics with custom animations and variables (no TailwindCSS dependencies).
- **Automated Database Seeding:** The PostgreSQL db gets populated automatically upon the first server start!
- **Authentication:** JWT-based secure authentication.

## Prerequisites
- Node.js (v16+)
- PostgreSQL (Make sure the database is created, the system handles generating the tables automatically).

## Installation

### 1. Database Setup
1. Open PostgreSQL locally or remote.
2. Create an empty database named `smartcare_db` (or whatever you configure in the `.env`).
```sql
CREATE DATABASE smartcare_db;
```

### 2. Backend Setup
1. Navigate to the `backend` folder: `cd backend`
2. Install dependencies: `npm install`
3. Configure your `backend/.env` file with your postgres credentials. Examples:
```env
PORT=5000
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=smartcare_db
JWT_SECRET=super_secret_jwt_key
```
4. Start the server:
```bash
npm run dev
# OR
node index.js
```
*Note: The first time the server successfully connects to the database, it will automatically run the `sql/setup.sql` to generate all needed tables and insert a default Admin account (`admin@smartcare.com` / `admin123`).*

### 3. Frontend Setup
1. Navigate to the `frontend` folder: `cd frontend`
2. Install dependencies: `npm install`
3. Ensure the API URL in `frontend/src/utils/axios.js` matches the backend (defaults to `http://localhost:5000/api`).
4. Start the Vite development server:
```bash
npm run dev
```

### 4. Admin Credentials
An admin account is generated automatically by the seeder.
- **Email**: `admin@smartcare.com`
- **Password**: `admin123`

You can use this account to view stats and manage users out-of-the-box!
