# Job Application Tracker

A full stack web app to track job applications and their status.

## Features
- Register and log in with JWT authentication
- Passwords hashed with bcrypt
- Add, update and delete applications
- Status board: Applied, Interview, Offer, Rejected
- Search by company or role
- Each user sees only their own data
- Responsive design

## Tech stack
- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express (REST API)
- **Database:** PostgreSQL with Sequelize ORM
- **Testing:** Postman

## Run locally
Requires Node.js 18.11+ and PostgreSQL.

1. Create a database: `CREATE DATABASE jobtracker;`
2. Create `server/.env`:
   ```
   PORT=5000
   DATABASE_URL=postgres://postgres:YOUR_PASSWORD@localhost:5432/jobtracker
   JWT_SECRET=your_long_random_secret
   ```
3. Start the backend: `cd server && npm install && npm run dev`
4. In a second terminal, start the frontend: `cd client && npm install && npm run dev`
5. Open http://localhost:5173

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Create an account |
| POST | /api/auth/login | Log in |
| GET | /api/applications | List applications |
| POST | /api/applications | Add an application |
| PUT | /api/applications/:id | Update an application |
| DELETE | /api/applications/:id | Delete an application |