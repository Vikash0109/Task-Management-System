# TaskFlow - Task Management App

A full-stack task management application built with React, Node.js, Express, and MongoDB.

## Features

- Create tasks with title and optional description
- View all tasks
- Edit task title and description
- Delete tasks
- Mark tasks as completed
- Persistent storage in MongoDB
- Validation and error handling with proper HTTP status codes

## Project Structure

```text
backend/
  controllers/
  config/
  models/
  routes/
  server.js
frontend/
  src/
    components/
    pages/
    services/
    App.jsx
    main.jsx
    styles.css
```

## Tech Stack

- Frontend: React.js with hooks, Vite
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose

## Setup

### 1. Backend

Go to the backend folder and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/todo_app
```

Start the backend:

```bash
npm run dev
```

### 2. Frontend

Go to the frontend folder and install dependencies:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

If you need to point the frontend to a different backend URL, set:

```env
VITE_API_URL=http://localhost:5000
```

## API Endpoints

- `POST /tasks` - Create a task
- `GET /tasks` - Get all tasks
- `PUT /tasks/:id` - Update a task
- `DELETE /tasks/:id` - Delete a task
- `PATCH /tasks/:id/complete` - Mark a task as completed

## Validation Rules

- Task title is required
- Empty task title is rejected with HTTP 400
- Marking an already completed task returns HTTP 400
- Missing tasks return HTTP 404
- Server errors return HTTP 500

## Notes

- Make sure MongoDB is running before starting the backend.
- The frontend expects the backend to be available at `http://localhost:5000` by default.
