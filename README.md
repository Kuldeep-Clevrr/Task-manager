# ProjectFlow

ProjectFlow is a full-stack project and task management app. Users can create accounts, admins can create projects, assign team members, create tasks, and track delivery progress. Members can view their assigned work and update task status.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express, Mongoose
- Database: MongoDB Atlas or any MongoDB connection string
- Auth: JWT with bcrypt password hashing
- Deployment: Railway, with separate frontend and backend services

## Monorepo Structure

```txt
apps/
  backend/   Express REST API
  frontend/  React Vite client
```

## Features

- Signup and login
- Signup role selection for `Admin` or `Member` access
- Admin-only project creation, editing, deletion, and team assignment
- Admin-only task creation and deletion
- Members can update status for tasks assigned to them
- Dashboard metrics for projects, task status, completion rate, upcoming work, and overdue work
- REST APIs with validation, MongoDB relationships, and role-based middleware

## Local Setup

1. Install dependencies:

npm install


npm run dev


Frontend: `http://localhost:5173`

Backend health check: `http://localhost:5051/health`

## API Overview

Auth:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`

Users:

- `GET /api/users` Admin only
- `PATCH /api/users/:id/role` Admin only

Projects:

- `GET /api/projects`
- `GET /api/projects/:id`
- `POST /api/projects` Admin only
- `PATCH /api/projects/:id` Admin only
- `DELETE /api/projects/:id` Admin only

Tasks:

- `GET /api/tasks`
- `POST /api/tasks` Admin only
- `PATCH /api/tasks/:id` Admin or assigned member status update
- `DELETE /api/tasks/:id` Admin only

Dashboard:

- `GET /api/dashboard`
